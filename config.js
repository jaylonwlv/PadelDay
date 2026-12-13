// ─────────────────────────────────────────────────────────────
// Good Finds Daily store settings. This is the only file you need to edit.
// ─────────────────────────────────────────────────────────────
window.PADEL_DAY = {
  // Price shown on the page. Must match the price in your Stripe Payment Links.
  price: 78,
  currency: "USD",

  // Stripe Payment Link for the tote (Stripe Dashboard > Payment Links).
  // Leave empty until you have it; the buy button will say checkout isn't connected yet.
  stripeLinks: {
    bag: "https://buy.stripe.com/7sYaEX8020Pp2rH3eO8k800",
  },

  // Ocarina page (/ocarina). Price shown on the page; it must match Stripe.
  // link: one Stripe Payment Link for every color (add a "Color" dropdown custom field to it in Stripe).
  // colorLinks: optional, one Payment Link per color, e.g. { pine: "https://buy.stripe.com/..." }. Used before link when set.
  ocarina: {
    price: 34,
    link: "",
    colorLinks: {},
  },

  // Grip Club subscription: fresh overgrips on a schedule. The section stays hidden until link is set.
  // name is what the site calls it everywhere; keep it the same as the Stripe product name.
  gripClub: {
    name: "Grip Club",
    link: "https://buy.stripe.com/bJecN56VYgOn2rHbLk8k804",
    price: 18,
    grips: 10,
    every: "2 months",
    perYear: 6, // boxes per year, used to tell Meta what a subscriber is worth
  },

  // Stripe customer portal login link (Settings > Billing > Customer portal), so subscribers can skip or cancel.
  manageSubscriptionLink: "https://billing.stripe.com/p/login/7sYaEX8020Pp2rH3eO8k800",

  // Optional free gift shown under the price. Off: the tote ships without overgrips.
  // Set enabled to false to hide it. value is what it's worth on its own.
  freeGift: {
    enabled: false,
    name: "5 overgrips",
    value: 10,
  },

  // Your Meta Pixel ID (Events Manager > Data sources). Leave empty to disable tracking.
  metaPixelId: "1815248366151803",

  // Shipping estimate shown on the page, e.g. "7–14 business days".
  shippingTime: "14–21 days",

  // Where customers can reach you.
  contactEmail: "jaylonw.lv@gmail.com",
};
