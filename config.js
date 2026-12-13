// ─────────────────────────────────────────────────────────────
// Good Finds Daily store settings. This is the only file you need to edit.
// ─────────────────────────────────────────────────────────────
window.PADEL_DAY = {
  // The ocarina (the homepage). Price shown on the page; it must match Stripe.
  // link: one Stripe Payment Link for every finish. The finish the buyer picked is sent to Stripe as the
  // checkout's "client reference ID" (e.g. "pine" or "pine_walnut"), shown on the payment in the Stripe Dashboard.
  // colorLinks: optional, one Payment Link per color, e.g. { pine: "https://buy.stripe.com/..." }. Used before link when set.
  ocarina: {
    price: 29,
    link: "https://buy.stripe.com/4gM7sL6VY55Fd6leXw8k805",
    colorLinks: {},
    // 2-pack: its own Stripe Payment Link at the bundle price. The option stays hidden until link is set.
    bundle: { price: 49, link: "https://buy.stripe.com/6oU3cvfsu2XxaYdbLk8k806" },
    // "I want them all": one of each finish. Hidden until link is set.
    all: { price: 119, link: "https://buy.stripe.com/bJe7sLa8a2Xx1nD8z88k807" },
  },

  // Grip Club subscription: fresh overgrips on a schedule. The section stays hidden until link is set.
  // name is what the site calls it everywhere; keep it the same as the Stripe product name.
  gripClub: {
    name: "Grip Club",
    link: "", // retired: the Stripe link is turned off
    price: 18,
    grips: 10,
    every: "2 months",
    perYear: 6, // boxes per year, used to tell Meta what a subscriber is worth
  },

  // Stripe customer portal login link (Settings > Billing > Customer portal), so subscribers can skip or cancel.
  manageSubscriptionLink: "https://billing.stripe.com/p/login/7sYaEX8020Pp2rH3eO8k800",

  // Your Meta Pixel ID (Events Manager > Data sources). Leave empty to disable tracking.
  metaPixelId: "1815248366151803",

  // Shipping estimate shown on the page, e.g. "7–14 business days".
  shippingTime: "7–14 days",

  // Where customers can reach you.
  contactEmail: "jaylonw.lv@gmail.com",
};
