# Chaqula Mixed Point — Website

A mobile-friendly business website for **Chaqula Mixed Point, Mombasa, Kenya**,
built to the project plan (`pan.md`) using the plan's **Option A** (§7):
simple static HTML, CSS and vanilla JavaScript — no framework, database,
ordering or payment system (the plan says not to build ordering/payment
unless the business confirms it; enquiries go by phone/WhatsApp).

## Contact numbers (from the plan)

- **0736 666 666** — also used as the WhatsApp number (see "To confirm" below)
- **0183 000 000**

## Pages

| File | Plan section |
|---|---|
| `index.html` | §4.1 Home — headline, Call Now / WhatsApp Us / Get Directions / View Menu, featured items, offers, gallery preview |
| `about.html` | §4.2 About Us — story, what makes us different, service approach, Mombasa base |
| `menu.html` | §4.3 Menu — filterable categories with photo, description, price, availability note and WhatsApp enquiry per item |
| `gallery.html` | §4.4 Gallery — food, premises and dining-experience photos, filter + lightbox |
| `contact.html` | §4.5 Contact & Location — both numbers (click-to-call), WhatsApp, map + directions, opening hours, enquiry form |

Styling lives in `css/style.css`; all behaviour and editable content lists
live in `js/script.js`.

## How the owner updates content (no admin panel in Option A)

Edit the lists at the top of `js/script.js` — the pages update automatically:

- `MENU` — item name, category, description, price (KSh), photo URL, badge, availability note
- `OFFERS` — homepage promotions (§4.6)
- `GALLERY` — photo URL, caption, category
- `CONFIG` — business name and phone/WhatsApp numbers

Opening hours, address and phone numbers also appear in the HTML pages
(search for them and update every occurrence).

## To confirm with the business owner (plan §9 / §12) — placeholders in use

The plan states this information still had to be confirmed, so the site
currently uses clearly-marked sample content for:

1. **Business category/menu** — assumed a food/dining business; menu items
   and prices in `js/script.js` are samples until the real menu is supplied.
2. **WhatsApp number** — assumed to be the first number, `0736 666 666`
   (`CONFIG.whatsappNumber`). Change that one line if a different number
   is on WhatsApp (plan §12.3).
3. **Exact address / map pin** — site shows "Mombasa, Kenya" and the map /
   Get Directions links search for the business in Mombasa. Add the street
   address / Google Maps pin to `contact.html` and the JSON-LD block once known.
4. **Opening hours** — sample hours (Mon–Thu 8–22, Fri–Sat 8–23, Sun 9–21)
   shown in footers, contact page and structured data; replace with real hours.
5. **Photos** — stock food/premises photos; replace with real photos of the
   premises and offerings (plan §6 prefers real business photography).
   Drop files into `assets/images/` and point the URLs at them.
6. **Logo & brand colours** — the official logo (`assets/images/Logo.jpeg`,
   "Chaqula Point — Authentic African Kitchen") is applied in the header and
   footer of every page and as the favicon. The site colour theme is
   turquoise (deep turquoise `#115e59`/`#042f2e`, accent `#128091`), matching
   the teal tones in the logo; the cream behind the logo image is kept.
7. **Social media links** — none were supplied, so none are shown yet.
8. **Google Business Profile** (§8) — owner to claim/create and keep details
   consistent with the site.

## Enquiries & ordering

Buttons and the contact form open WhatsApp (`https://wa.me/254736666666`)
with a pre-filled message. Nothing is stored on the website — the customer
sends the WhatsApp message to confirm. Phone numbers are click-to-call
(`tel:` links) everywhere.

## Deploy

Publish this folder with static hosting (any web server, GitHub Pages,
Netlify, Vercel…) over HTTPS, connect the domain, then submit the sitemap
to search engines (plan §10.7). To run locally, open `index.html` or serve
the folder with any static server (e.g. `npx serve .`).
