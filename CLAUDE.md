# Working on the GlobXpay Knowledge Base

Static site, no build step. Arabic is the default language (RTL); every user-facing string needs Arabic and English. See README.md for the file map, the admin flow and access control.

## Content rules (from the owner)

- Never delete or replace existing content without the owner's explicit approval. Add alongside. To retire something, archive it (admin page or `archived: true` in `data/content-overrides.js`) instead of removing it.
- When new information conflicts with existing content, do not overwrite. Add a review note in `REVIEW` (`data/sections.js`) on the affected topics and tell the owner what conflicts.
- Avoid duplicates: search the existing topics (`data/knowledge-base.js`, `data/partners.js`, `config.js`) before adding. Extend an existing topic when the subject is the same.
- Put new content in the existing structure: an existing category if one fits; otherwise a new category placed in a section in `SECTIONS`. Unplaced categories fall into "Other references" automatically.
- Record each batch of new content in `UPDATES` (`data/updates.js`), newest first, with the topic/document ids.
- Values that are not confirmed get `{tbc}` (partner data) or a review note. Do not guess fees, limits or dates.
- New documents: put the file in `documents/` (confidential ones in `restricted/`) and add an entry to `config.js` → `files` with `id`, `category`, `description`/`descriptionEn`, `updated` (YYYY-MM-DD), `size` and `visibility` (`shareable` | `internal` | `confidential`).

## Code rules

- Classic scripts share one global scope. Top-level `const`s are not on `window`: check them with `typeof X !== 'undefined'`. Never redeclare a global (notably `L` in `data/partners.js`, `esc`, `t`, `lang` in `assets/app.js`).
- Base data arrays and maps (`ARTICLES`, `CATEGORIES`, `ARTICLE_BY_ID`, `CATEGORY_BY_ID`, `DOCUMENTS`, `DOC_BY_ID`) are mutated in place, never reassigned.
- Script order matters and is the same in `index.html` and `admin.html`: config → data files → `content-overrides.js` → `kb-extend.js` → views → `app.js` (or `admin.js`).
- After changing any asset or data file, bump the `?v=` query on every script and stylesheet tag in both HTML files.
- Use CSS logical properties (`inline-start`/`inline-end`) so RTL and LTR both work. Test both languages and dark mode.
- Test with a local server (`python3 -m http.server`), not `file://`: the Excel/Word previews use `fetch`.
