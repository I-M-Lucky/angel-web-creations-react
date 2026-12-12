# Angel Web Creations — React + Vite + Tailwind v4 + GSAP + Three.js

    npm install
    npm run dev        # local dev server
    npm run build      # production build in /dist

Deploys as-is to Vercel (framework preset: Vite, root directory: this folder).

## Where things live
- `src/components/` — one file per section (Hero, About, Process, Services, Works/Projects, Connect, footer)
- `src/components/Works.jsx` — the `projects` array at the top holds every project card (title, tagline, description, screenshot, live link)
- `src/components/Connect.jsx` — email, phone and social links
- `src/index.css` — brand blue (`--color-base` light accent, `--color-angel` solid fill) and the hidden scrollbar
- `public/images/` — hero portraits, process cards, project screenshots, poster
- `public/video/angel-web-creations.mp4` — the screen recording shown in the Connect section

## Contact form
A dropdown lets the visitor choose **Send via Email** or **Send via WhatsApp**.
- Email opens a pre-filled email to the studio inbox (or POSTs to `VITE_CONTACT_ENDPOINT` if set in `.env`).
- WhatsApp opens `wa.me/919643388118` with the enquiry pre-filled. Change the number in `ContactModal.jsx` (`WHATSAPP_NUMBER`).

## SEO
Live domain: https://angel-web-creations-react.vercel.app/ — if it changes, update `index.html`, `public/robots.txt`, `public/sitemap.xml` and the project link in `Works.jsx`.
