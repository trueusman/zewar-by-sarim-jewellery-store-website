# Rules for working on this code

Read `README.md` first: it has the map of the files and the common changes.

- **Two projects.** This is the website. The panel where pieces are changed is `zewar-admin`, next to this folder. Collections and kinds must be the same in both, and in the database.
- **Never edit** `src/data/pieces.js` or `public/pieces`: they are made again before every start and build.
- **Any piece can be deleted in the panel.** Code that names a piece must work when it is gone: `findProduct(id)` can be undefined, and `inCollection(id)` can be empty.
- **No prices on the site.** The owner wants customers to ask on WhatsApp. Do not show made-up reviews as real ones.
- **Secrets:** only the public Supabase key (`sb_publishable_...`) may be in the code. Never a secret key, a password or the deploy hook address. This repo is public.
- **Style:** plain CSS in `src/index.css`, under the heading of its part; no Tailwind, no new library without a good reason. Simple English in names, comments and texts on the site.
- **Movement** must stop for people who ask for less of it (`calm()` in `src/effects/motion.js`), and hover effects are only for a mouse.
- **Check before you finish:** `npm run build`, then the page at 375 and 1280 wide, without errors in the console.
- **A push to `main` goes live by itself.** Ask the owner of the project before pushing.
