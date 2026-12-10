/* ==========================================================================
   EDIT THIS FILE — every business detail shown on the site comes from here.
   Nothing else needs changing to go live except the pages' own copy.

   Values in [square brackets] are placeholders. Replace them before launch.
   See README.md, "What to fill in before going live".
   ========================================================================== */

window.SITE = {
  business: {
    // Trading name shown in the header, footer and page titles.
    name: "[Your Company]",

    // What you are: the line under the logo in the footer.
    descriptor: "Loan against property, arranged through Andromeda",

    // Customer-facing contact details.
    phone: "+91 90000 00000",          // shown on the site
    phoneDial: "+919000000000",        // same number, digits only, for tap-to-call
    whatsapp: "+91 90000 00000",       // shown as text (optional)
    email: "hello@example.com",
    address: [
      "[Building / floor]",
      "[Street, area]",
      "[City] — [PIN]",
      "[State], India"
    ],
    hours: "Mon–Sat, 10:00–19:00 IST",

    // Legal / compliance block. Keep these accurate for an Indian aggregator.
    grievanceOfficer: "[Name], [Designation] — grievance@example.com",
    entityLine: "[Registered entity name] · [City], India",

    // Domains and links.
    siteUrl: "https://example.com",
    linkedin: "#"
  },

  // The loan distribution partner. Loans are placed through this partner's
  // lender panel; the site must never read as if the business lends itself.
  partner: {
    name: "Andromeda",
    legalName: "Andromeda Sales & Distribution Pvt Ltd",
    role: "Loan distribution partner",
    // Confirm the exact entity and registration details with Andromeda's
    // compliance team before publishing — they go in the legal pages.
    registration: "[Andromeda entity / registration details to be confirmed]"
  },

  // Indicative figures only — lenders set the final terms. Update or remove.
  rates: {
    lapRateFrom: "[x.xx]% p.a.",
    lapRateTo: "[xx.xx]% p.a.",
    lapLtv: "up to [xx]% of property value",
    lapTenure: "up to [xx] years",
    processingFee: "[x.xx]% of loan amount",
    dematAmc: "₹[xxx] + GST per year",
    itrFee: "from ₹[x,xxx]",
    creditCardFee: "Nil joining fee on [x] cards"
  },

  // Lead form handling.
  // Leave `endpoint` empty and the forms fall back to a pre-filled email draft
  // (clearly labelled as not yet connected). Set it to your form/CRM URL
  // (e.g. a Formspree, Netlify Forms or your own API) to post leads live.
  form: {
    endpoint: "",
    method: "POST",
    // Set to true only once `endpoint` is live and tested.
    connected: false
  }
};
