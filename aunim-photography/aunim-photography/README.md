# Aunim Photography — Website

A full, ready-to-deploy website for Mahdiuzzaman Aunim, wedding photographer
moving from Dhaka to Denmark. Plain HTML/CSS/JS — no build step, no
framework, works anywhere static sites are hosted (Vercel, Netlify, GitHub
Pages, or the eventual custom domain).

## What's inside

```
aunim-photography/
├── index.html          Home
├── portfolio.html       Full gallery with filters (Dhaka / Denmark / Destination)
├── prices.html          Packages + live currency converter
├── about.html           Aunim's story
├── contact.html         Booking form → preview → download / email / WhatsApp
├── css/style.css        All styling (one file, uses CSS variables for the palette)
├── js/main.js           Nav, animations, currency conversion, booking logic
└── images/              Photo slots — see images/README.md
```

## 1. Add real photos

Every photo on the site is a placeholder until you drop in a real file with
the matching name. See **`images/README.md`** for the exact list of file
names and where each one appears.

## 2. Update contact details

Open `js/main.js` and edit the `CONFIG` block at the very top:

```js
const CONFIG = {
  studioName: "Mahdiuzzaman Aunim Photography",
  email: "hello@aunimphotography.com",   // real inbox
  whatsappNumber: "4571364814",           // digits only, country code first, no +, no spaces
  instagram: "https://instagram.com/...",
  facebook: "https://facebook.com/...",
  threads: "https://threads.net/@...",
};
```

Every WhatsApp button, email link, and social icon on every page reads from
this one place — update it once and the whole site updates.

## 3. How the booking flow works (no backend needed)

1. A couple fills in the form on `contact.html`.
2. Clicking **Preview My Inquiry** opens a modal showing exactly what will
   be sent — nothing is sent yet.
3. From there they can:
   - **Download PDF** — a styled booking-summary PDF, generated in the
     browser (via jsPDF, loaded from a CDN).
   - **Send via Email** — opens their email app with your address, a
     subject line, and the full inquiry pre-filled in the body.
   - **Send via WhatsApp** — opens WhatsApp with the same details
     pre-filled, ready to send to your number.

This means the form works immediately with **zero backend, zero API keys,
and zero monthly cost** — it uses the couple's own email/WhatsApp app to
actually send the message, so nothing gets lost in spam filters.

If you'd rather have inquiries land directly in an inbox or database
without the couple's own apps opening, that needs a small backend (e.g. a
Vercel serverless function + an email API like Resend) — happy to add that
next if you want it.

## 4. Currency converter (Prices page)

Package prices are stored once in USD (inside `js/main.js` →
`PACKAGES_USD` / the `data-price-usd` attributes in `prices.html`). The
page fetches live exchange rates from a free, no-key API
(`open.er-api.com`) and converts into DKK, EUR, GBP, or BDT on the fly. If
the fetch fails (e.g. offline), it falls back to fixed approximate rates
automatically — the page never breaks.

To change a package price, just edit the `data-price-usd="1200"` attribute
on that package's price element in `prices.html`.

## 5. Deploy to Vercel

**Option A — drag and drop (fastest):**
1. Go to [vercel.com/new](https://vercel.com/new).
2. Drag this whole `aunim-photography` folder onto the page.
3. Deploy — Vercel auto-detects it as a static site, no config needed.

**Option B — via GitHub:**
1. Push this folder to a new GitHub repo.
2. In Vercel, "Import Project" → select the repo.
3. Framework preset: **Other** (or "Static"). No build command needed,
   output directory is the project root.
4. Deploy.

When the real domain is ready, add it under Vercel → Project → Settings →
Domains, and point its DNS to Vercel.

## 6. Made with ♥ Ramisha

Every page footer credits Ramisha as the site builder — this line lives in
each HTML file's `.footer-bottom` if it ever needs updating.
