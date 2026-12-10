# Riya VIP SPA — Website (Node.js)

Pink-themed spa & massage website built with **Node.js + Express + EJS**.

## Run

```
npm install
npm start          # http://localhost:3000
npm run dev        # auto-restart on file changes
```

## Where to change things

| What | File |
|---|---|
| Phone, WhatsApp, email, address, hours, social links, areas | `config/site.js` |
| Services, prices, durations, service page text | `data/services.js` |
| Location cards / location pages | `data/locations.js` |
| FAQs, reviews, offers, booking steps, blog posts | `data/content.js` |
| Logo (temporary) | `public/images/logo.svg` (+ `favicon.svg`) |
| Colours / design | `public/css/style.css` (`:root` variables) |
| Photos | Add `image: '/images/services/xyz.jpg'` to a service; gallery list in `views/gallery.ejs` |

Booking & contact form submissions are saved to `data/submissions.json`.

## Pages

- `/` Home
- `/services/` and `/services/<slug>/` (Swedish, Deep Tissue, Thai, Hot Stone, Head, Foot, Couple + more)
- `/pricing/`, `/spa-offers/`, `/location/`, `/location/<near-area-spa>/`
- `/about-us/`, `/gallery/`, `/contact-us/`, `/booking/`, `/blog/`, `/<blog-post-slug>/`
- `/sitemap.xml`, `/robots.txt`
