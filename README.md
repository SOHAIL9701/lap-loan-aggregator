# LAP Loan Aggregator — static website

A minimal marketing and lead-generation site for a loan-against-property aggregator business in India,
trading as an aggregator whose loans are placed through **Andromeda** as its loan distribution partner.

Every file here is hand-written: plain HTML5, one CSS file and one vanilla JavaScript file. There is no
framework, no page builder, no drag-and-drop editor and no generated export — nothing to rebuild, and
nothing in the source that ties it to a site builder. Deploy it anywhere that serves static files.

**Live site:** <https://sohail9701.github.io/lap-loan-aggregator/> — published from this folder's repo at
<https://github.com/SOHAIL9701/lap-loan-aggregator> with GitHub Pages. Push to `main` and the live site
updates in a minute or two.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Homepage. Hero + the four service options in a 2x2 grid (Loan, Demat Account, Tax and ITR Help Support, Credit Card). |
| `loan.html` | Loan against property: what it is, who it suits, eligibility, documents, timeline, lead form. |
| `demat-account.html` | Demat account: what it is, eligibility, documents, charges, lead form. |
| `tax-itr.html` | Tax and ITR help: services, documents, dates, lead form. |
| `credit-card.html` | Credit cards: card types, eligibility, charges to check, lead form. |
| `about.html` | Who we are, how we are paid, how a file moves. |
| `contact.html` | Phone, email, WhatsApp, address, hours, grievance officer, general enquiry form. |
| `privacy.html` | Privacy policy — **draft**, marked as such on the page. Written for an Indian data fiduciary (DPDP Act, 2023), to be finalised with your lawyer and Andromeda's compliance team. |
| `terms.html` | Terms of use — **draft**, marked as such on the page. Aggregator role, Andromeda as distribution partner, indicative figures, fees, liability, governing law. |
| `404.html` | Not-found page (some hosts pick it up automatically). |
| `assets/config.js` | **Every business detail on the site.** Edit this first. |
| `assets/styles.css` | The whole design. One accent colour, no framework. |
| `assets/main.js` | Placeholder injection, nav highlighting, lead form handling. |

## Run it locally

Either open `index.html` directly in a browser, or serve the folder so that relative URLs behave
exactly as they will in production:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Edit the site

**Business details live in one place: `assets/config.js`.** Name, phone, email, address, hours,
grievance officer, indicative rates and the form endpoint are all there. Anything left in
`[square brackets]` is a placeholder that must be replaced before launch.

The HTML pages carry the same values as fallback text (for visitors with JavaScript off), so if you
change a phone number in `config.js`, also search the HTML for the old value and replace it. A
quick way to find them:

```bash
grep -rn "90000 00000\|example.com\|\[Your Company\]" --include="*.html" .
```

Wording, section order and colours follow the same pattern: text is plain HTML in each page, and
the accent colour is the `--accent` variable at the top of `assets/styles.css`
(currently a deep teal, `#14544b`).

## The Andromeda partnership

The site names Andromeda as the loan distribution partner rather than presenting a lender of its own.
Everything that depends on the partnership lives in one block in `assets/config.js`:

```js
partner: {
  name: "Andromeda",
  legalName: "Andromeda Sales & Distribution Pvt Ltd",
  role: "Loan distribution partner",
  registration: "[Andromeda entity / registration details to be confirmed]"
}
```

Those values are injected wherever the partner is named — the homepage line under the hero, the About
page's partner panel, the loan page notice, the contact page and the footer disclaimer of every page.
Confirm the exact entity name and registration details with Andromeda's compliance team and put them in
`partner.registration` (and in the terms page, where the same placeholder appears).

## The legal pages are drafts

`privacy.html` and `terms.html` each carry a visible amber draft banner, are titled "(draft)", are labelled
"(draft)" in the footer of every page, and end with a section listing the points still to settle. They are
written as a starting point for your lawyer and Andromeda's compliance review — not settled text.

When they are finalised: remove the draft banner from each page, drop "(draft)" from the two titles, and
replace the footer labels. Find them quickly with:

```bash
grep -rn "draft\|DRAFT" --include="*.html" .
```

## Connect the lead forms

Each form has `data-lead-form` and posts `name`, `phone`, `email`, `city`, `service`, `message` and
`consent`. Until an endpoint is set, submitting a form shows a clearly marked notice and an
"open the email draft" link — nothing is pretended to be live.

To collect leads automatically, set `form.endpoint` in `assets/config.js`:

```js
form: {
  endpoint: "https://formspree.io/f/xxxxxxx", // or your own API / CRM webhook
  method: "POST",
  connected: true     // set true only after you have tested a real submission
}
```

The request is sent as JSON with `Content-Type: application/json`. Formspree, Basin, Getform and
Netlify Forms all accept that; for Netlify's built-in handling instead, replace the form tag with
`data-netlify="true"` and remove `data-lead-form`. If your CRM needs form-encoded data, change the
`fetch` block in `assets/main.js` to send `new FormData(form)`.

Spam: the forms have no captcha. If you start getting junk, add a honeypot field or move the
endpoint to a service with built-in filtering (Formspree and Netlify both offer it).

## Deploy

Any static host works. The files are self-contained apart from each other.

- **Netlify / Vercel / Cloudflare Pages** — drag the folder in, or connect the repo. No build command, publish directory `/`.
- **GitHub Pages** — push the folder to a repo, enable Pages on the branch root.
- **S3 + CloudFront, or any cPanel/shared host** — upload the contents of this folder to the web root (`public_html`).
- **Nginx/Apache** — point the site root at the folder. For clean URLs, or HTTPS, use the host's own settings.

After deploying, set `business.siteUrl` in `assets/config.js` and the `canonical` links in each
page's `<head>` to the real domain, then submit the sitemap-free site to Search Console if you want
indexing.

## Before going live — checklist

1. **Replace every placeholder in `assets/config.js`**: company name, registered entity, address,
   phone (both the display number and `phoneDial`), email, WhatsApp, hours, grievance officer, the
   indicative rates, and the Andromeda entity/registration details under `partner`.
2. **Decide what to do with the rates.** The figures on the homepage and service pages are marked
   as indicative. Either publish a real range you can defend, or remove those blocks — a stale rate
   is a compliance and trust problem.
3. **Connect the forms** (see above) and send yourself one test lead.
4. **Write the real copy where it says so**: About page ("We started in [City]…", team background,
   cities served), and the legal pages' dates and jurisdiction (`[City], [State]`).
5. **Finish the legal pages.** They are marked as drafts on purpose. Sit with your lawyer and
   Andromeda's compliance team, settle the points listed at the end of each page, then remove the draft
   banner, the "(draft)" titles and the footer "(draft)" labels. Nothing on the site should read as
   settled legal wording until that review is done.
6. **The Andromeda arrangement.** Check your distribution agreement for what it lets you say publicly —
   which lender names, rates and turnaround you may quote — and any registration or disclosure Andromeda's
   compliance team requires on your site. Card and demat referrals are separate commission arrangements
   with the issuer or broker. Nothing on this site should read as an offer of credit by you.
7. **Add the boring essentials**: favicon, a real Open Graph image, Google Analytics or Plausible if
   you want traffic numbers, and `sitemap.xml` if the site grows.

## Notes on how it is built

- The homepage grid holds exactly four cards, in this order: Loan, Credit Card (top row); Tax and ITR
  Help Support, Demat Account (bottom row).
- Mobile-first CSS. The four-card grid is one column by default and two columns from 640px.
- No web fonts, no icon library, no images to optimise — the page weight is a few tens of kilobytes.
- Accessibility: skip link, visible focus rings, labelled form fields, `aria-current` on the active
  nav item, status messages announced with `aria-live`, respects `prefers-reduced-motion`.
- Works without JavaScript: all content and links are plain HTML. Only the config injection, the
  form's inline status message and the "not connected" fallback need it.
- Every page is written by hand and validated as static HTML — no templating engine, no build output,
  no builder metadata. Changing the site is editing these files directly.
- Tested in current Chrome, Firefox and Safari, and at 360px, 768px and 1440px widths.
