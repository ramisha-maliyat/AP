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
  phoneNumber: "+4571364814",             // used for the "Call" quick-contact button, keep the +
  instagram: "https://instagram.com/...",
  facebook: "https://facebook.com/...",
  threads: "https://threads.net/@...",
};
```

Every WhatsApp button, Call button, email link, and social icon on every page reads from
this one place — update it once and the whole site updates. A small round
quick-contact button sits bottom-right on every page (tap it → WhatsApp or
Call) for casual messages, separate from the full booking form.

## 3. How the booking flow works

`contact.html` is a full quote builder, not just a contact form: bride/groom
names, contact + address details, one or more event dates (with "+ Add
Another Date"), hourly photography/cinematography coverage with live
pricing, add-ons, delivery speed, a running total, venue details, a plan
field, a typed digital signature, and a terms checkbox.

- **Preview Agreement** — opens a read-only preview of everything, with
  buttons to download it as a PDF, or send it manually via email/WhatsApp.
  Nothing is sent automatically at this step.
- **Submit Agreement** — requires a typed signature and the terms checkbox,
  then actually sends the booking: one email to the studio, one
  auto-confirmation to the couple (see EmailJS setup below). If EmailJS
  isn't configured yet, it falls back to opening the studio's own email
  app with everything pre-filled, so it still works with zero setup.

### Turning on real automatic emails (EmailJS — free, ~10 minutes)

By default, hitting Submit opens *your* email app with the agreement
pre-filled — reliable, but it means you have to actually hit send, and the
couple doesn't get an automatic confirmation. To make both emails send
automatically with no backend server:

1. Create a free account at [emailjs.com](https://www.emailjs.com) (free tier covers ~200 emails/month).
2. Add an **Email Service** (e.g. connect your Gmail/Outlook) — note its **Service ID**.
3. Create two **Email Templates**:
   - **Studio notification** — sent to your own inbox. Use variables like `{{couple_name}}`, `{{email}}`, `{{phone}}`, `{{event_dates}}`, `{{total}}`, `{{message}}`, etc. (see the full list of variables passed in `trySendViaEmailJS()` in `js/main.js`).
   - **Client auto-reply** — sent *to* `{{email}}` (set the template's "To" field to `{{email}}`), confirming their inquiry was received.
   - Note each template's **Template ID**.
4. Find your **Public Key** under Account → API Keys.
5. Paste all four values into `CONFIG.emailjs` in `js/main.js`:
   ```js
   emailjs: {
     publicKey: "your_public_key",
     serviceId: "your_service_id",
     studioTemplateId: "template_for_studio",
     clientTemplateId: "template_for_client",
   },
   ```
6. Deploy. From then on, Submit Agreement sends both emails directly from
   the couple's browser — no server, no monthly hosting cost.

### Adjusting coverage pricing

Package rates and add-on prices live in two places that need to match:
`RATES` and the `data-price` attributes near the top of `js/main.js`, and
the visible numbers in the `.builder-block` sections of `contact.html`.
Update both when prices change.

## 4. Currency converter (Prices page)

Package prices are stored once in USD (inside `js/main.js` →
`PACKAGES_USD` / the `data-price-usd` attributes in `prices.html`). The
page fetches live exchange rates from a free, no-key API
(`open.er-api.com`) and converts into DKK, EUR, GBP, or BDT on the fly. If
the fetch fails (e.g. offline), it falls back to fixed approximate rates
automatically — the page never breaks.

To change a package price, just edit the `data-price-usd="1200"` attribute
on that package's price element in `prices.html`.

## 5. Legal pages

`privacy-policy.html` and `terms-of-use.html` are included and linked in
every page's footer. They're starter templates — read the note at the top
of each and have them reviewed before relying on them.

## 6. Deploy to Vercel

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

## 7. Made with ♥ Ramisha

Every page footer credits Ramisha as the site builder — this line lives in
each HTML file's `.footer-bottom` if it ever needs updating.
