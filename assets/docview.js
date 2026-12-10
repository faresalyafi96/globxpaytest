/* ============================================================================
   معاينة المستندات داخل الموقع — Excel (.xlsx) و Word (.docx)
   ----------------------------------------------------------------------------
   بدون مكتبات خارجية: ملفات xlsx/docx هي ملفات ZIP تحتوي XML.
   نقرأ فهرس الـ ZIP، ونفك الضغط بـ DecompressionStream المدمج في المتصفح،
   ثم نحوّل XML إلى جدول أو نص.
   تُستخدم أيضًا لاستخراج النص للبحث داخل الملفات.
   ============================================================================ */
'use strict';

const DocView = (function () {
    const books = new Map();   /* url → Promise<book> */
    const texts = new Map();   /* url → Promise<[{where, text}]> */

    const u16 = (b, o) => b[o] | (b[o + 1] << 8);
    const u32 = (b, o) => (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;
    const parseXml = s => new DOMParser().parseFromString(s, 'application/xml');
    const kids = (el, name) => Array.from(el.getElementsByTagNameNS('*', name));
    const kid = (el, name) => el.getElementsByTagNameNS('*', name)[0] || null;
    const wAttr = (el, name) => el && (el.getAttribute('w:' + name) ?? el.getAttributeNS('http://schemas.openxmlformats.org/wordprocessingml/2006/main', name));

    function supported() { return typeof DecompressionStream !== 'undefined' && typeof DOMParser !== 'undefined'; }

    async function fetchBytes(url) {
        /* إعادة التوجيه هنا تعني صفحة تسجيل الدخول (Cloudflare Access) لا الملف */
        const r = await fetch(url, { credentials: 'same-origin', redirect: 'manual' });
        if (r.type === 'opaqueredirect' || r.status === 401 || r.status === 403) throw Object.assign(new Error('forbidden'), { code: 'forbidden' });
        if (!r.ok) throw new Error('http ' + r.status);
        const type = r.headers.get('content-type') || '';
        if (/text\/html/.test(type)) throw Object.assign(new Error('forbidden'), { code: 'forbidden' }); /* صفحة تسجيل دخول بدل الملف */
        return new Uint8Array(await r.arrayBuffer());
    }

    /* قراءة فهرس ZIP (Central Directory) */
    function unzip(buf) {
        let e = -1;
        for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
            if (u32(buf, i) === 0x06054b50) { e = i; break; }
        }
        if (e < 0) throw new Error('not-zip');
        const count = u16(buf, e + 10);
        let p = u32(buf, e + 16);
        const dec = new TextDecoder();
        const files = {};
        for (let k = 0; k < count && u32(buf, p) === 0x02014b50; k++) {
            const method = u16(buf, p + 10), csize = u32(buf, p + 20);
            const nlen = u16(buf, p + 28), xlen = u16(buf, p + 30), clen = u16(buf, p + 32);
            const lho = u32(buf, p + 42);
            files[dec.decode(buf.subarray(p + 46, p + 46 + nlen))] = { method, csize, lho };
            p += 46 + nlen + xlen + clen;
        }
        return { buf, files };
    }

    async function readEntry(zip, name) {
        const f = zip.files[name];
        if (!f) return null;
        const b = zip.buf, o = f.lho;
        const start = o + 30 + u16(b, o + 26) + u16(b, o + 28);
        const data = b.subarray(start, start + f.csize);
        if (f.method === 0) return new TextDecoder().decode(data);
        if (f.method !== 8) throw new Error('zip-method');
        const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        return await new Response(stream).text();
    }

    /* ------------------------------- Excel ------------------------------- */
    function colIndex(ref) {
        let n = 0;
        for (const ch of ref) {
            const c = ch.charCodeAt(0);
            if (c < 65 || c > 90) break;
            n = n * 26 + (c - 64);
        }
        return n - 1;
    }

    function cleanNumber(v) {
        const n = Number(v);
        if (!isFinite(n)) return v;
        return String(parseFloat(n.toPrecision(12)));
    }

    async function openXlsx(url) {
        if (books.has(url)) return books.get(url);
        const p = (async () => {
            const zip = unzip(await fetchBytes(url));
            const wb = parseXml(await readEntry(zip, 'xl/workbook.xml'));
            const relXml = await readEntry(zip, 'xl/_rels/workbook.xml.rels');
            const rel = {};
            if (relXml) kids(parseXml(relXml), 'Relationship').forEach(r => { rel[r.getAttribute('Id')] = r.getAttribute('Target'); });

            const ssXml = await readEntry(zip, 'xl/sharedStrings.xml');
            const ss = ssXml ? kids(parseXml(ssXml), 'si').map(si =>
                kids(si, 't').filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('')) : [];

            const sheets = kids(wb, 'sheet')
                .filter(s => !/hidden/i.test(s.getAttribute('state') || ''))
                .map(s => {
                    const rid = s.getAttribute('r:id') || s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
                    let target = rel[rid] || '';
                    target = target.startsWith('/') ? target.slice(1) : 'xl/' + target.replace(/^\.\//, '');
                    return { name: s.getAttribute('name'), path: target, rows: null };
                })
                .filter(s => zip.files[s.path]);
            return { zip, ss, sheets };
        })();
        books.set(url, p);
        p.catch(() => books.delete(url));
        return p;
    }

    async function sheetRows(book, i) {
        const s = book.sheets[i];
        if (s.rows) return s.rows;
        const doc = parseXml(await readEntry(book.zip, s.path));
        const rows = [];
        kids(doc, 'row').forEach(r => {
            const row = [];
            kids(r, 'c').forEach(c => {
                const ref = c.getAttribute('r');
                const ci = ref ? colIndex(ref) : row.length;
                const t = c.getAttribute('t');
                const vEl = kid(c, 'v');
                let v = '';
                if (t === 's') v = vEl ? (book.ss[+vEl.textContent] ?? '') : '';
                else if (t === 'inlineStr') v = kids(c, 't').map(x => x.textContent).join('');
                else if (t === 'b') v = vEl ? (vEl.textContent === '1' ? 'TRUE' : 'FALSE') : '';
                else if (t === 'str' || t === 'e') v = vEl ? vEl.textContent : '';
                else v = vEl ? cleanNumber(vEl.textContent) : '';
                row[ci] = String(v).trim();
            });
            for (let k = 0; k < row.length; k++) if (row[k] == null) row[k] = '';
            if (row.some(x => x !== '')) rows.push(row);
        });
        /* حذف الأعمدة الفارغة تمامًا */
        const width = Math.max(0, ...rows.map(r => r.length));
        const keep = [];
        for (let c = 0; c < width; c++) if (rows.some(r => (r[c] || '') !== '')) keep.push(c);
        s.rows = rows.map(r => keep.map(c => r[c] || ''));
        return s.rows;
    }

    /* ------------------------------- Word ------------------------------- */
    function runsHtml(p, esc) {
        let out = '';
        kids(p, 'r').forEach(r => {
            if (r.parentNode && r.parentNode.localName === 'r') return;
            const rPr = kid(r, 'rPr');
            const bEl = rPr && kid(rPr, 'b');
            const bold = bEl && !/^(0|false)$/.test(wAttr(bEl, 'val') || '');
            let txt = '';
            Array.from(r.childNodes).forEach(n => {
                if (n.localName === 't') txt += esc(n.textContent);
                else if (n.localName === 'tab') txt += ' ';
                else if (n.localName === 'br' || n.localName === 'cr') txt += '<br>';
                else if (n.localName === 'sym') txt += '☐';
            });
            if (txt) out += bold ? `<strong>${txt}</strong>` : txt;
        });
        return out;
    }

    function paraHtml(p, esc) {
        const pPr = kid(p, 'pPr');
        const style = pPr ? (wAttr(kid(pPr, 'pStyle'), 'val') || '') : '';
        const jc = pPr ? (wAttr(kid(pPr, 'jc'), 'val') || '') : '';
        const inner = runsHtml(p, esc);
        if (!inner.replace(/<br>|\s|&nbsp;/g, '')) return '';
        const align = /center/.test(jc) ? ' style="text-align:center"' : '';
        if (/^(Title|Heading1|1)$/i.test(style)) return `<h2 dir="auto"${align}>${inner}</h2>`;
        if (/^Heading\d|^\d$/i.test(style)) return `<h3 dir="auto"${align}>${inner}</h3>`;
        const isList = pPr && kid(pPr, 'numPr');
        return `<p dir="auto"${align}${isList ? ' class="docx-li"' : ''}>${inner}</p>`;
    }

    function blockHtml(node, esc) {
        if (node.localName === 'p') return paraHtml(node, esc);
        if (node.localName === 'tbl') {
            const rows = Array.from(node.childNodes).filter(n => n.localName === 'tr');
            return `<div class="table-wrap"><table class="docx-table">${rows.map(tr =>
                `<tr>${Array.from(tr.childNodes).filter(n => n.localName === 'tc').map(tc =>
                    `<td dir="auto">${Array.from(tc.childNodes).map(n => blockHtml(n, esc)).join('')}</td>`).join('')}</tr>`
            ).join('')}</table></div>`;
        }
        if (node.localName === 'sdt') {
            const content = kid(node, 'sdtContent');
            return content ? Array.from(content.childNodes).map(n => blockHtml(n, esc)).join('') : '';
        }
        return '';
    }

    async function docxHtml(url, esc) {
        const zip = unzip(await fetchBytes(url));
        const doc = parseXml(await readEntry(zip, 'word/document.xml'));
        const body = kid(doc, 'body');
        if (!body) throw new Error('docx');
        return Array.from(body.childNodes).map(n => blockHtml(n, esc)).join('');
    }

    /* ------------------------- استخراج النص للبحث ------------------------- */
    async function extractText(url, type) {
        if (texts.has(url)) return texts.get(url);
        const p = (async () => {
            if (type === 'sheet') {
                const book = await openXlsx(url);
                const out = [];
                for (let i = 0; i < book.sheets.length; i++) {
                    (await sheetRows(book, i)).forEach(r => out.push({ where: book.sheets[i].name, sheet: i, text: r.filter(Boolean).join(' | ') }));
                }
                return out;
            }
            if (type === 'word') {
                const zip = unzip(await fetchBytes(url));
                const doc = parseXml(await readEntry(zip, 'word/document.xml'));
                return kids(doc, 'p').map(p => ({ where: '', text: kids(p, 't').map(t => t.textContent).join('').trim() })).filter(x => x.text);
            }
            return [];
        })();
        texts.set(url, p);
        p.catch(() => texts.delete(url));
        return p;
    }

    return { supported, openXlsx, sheetRows, docxHtml, extractText };
})();
