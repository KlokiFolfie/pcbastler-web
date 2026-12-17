# Version stamp on scripts and styles (17. 12. 2026)

`styles.css` (with its imported `tokens.css` and `base.css`), `motion.js`, `field.js` and `scene.js` are now linked as `file?v=<hash of the file>`. Cloudflare and browsers cached the old files, so a new page was shown with old styles (broken menu, no animation). The hash changes only when the file changes.
