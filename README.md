# Good Finds Daily store

A one-product static site for Vercel. Checkout runs on Stripe Payment Links, and ad tracking on the Meta Pixel. No build step and no dependencies.

## 1. Fill in config.js

Everything you need to change is in `config.js`:

- `stripeLinks.bag`: the Stripe Payment Link for the checkered tote (step 2)
- `gripClub`: the Grip Club overgrip subscription (step 2). Hidden until `gripClub.link` is set; `gripClub.name` renames it everywhere on the site.
- `manageSubscriptionLink`: Stripe's customer portal login link, so subscribers can skip or cancel (shown in the footer and policies).
- `freeGift`: an optional free gift shown under the price (currently off; the tote ships without overgrips).
- `metaPixelId`: your Pixel ID from Meta Events Manager
- `shippingTime`: for example `"14–21 days"`
- `contactEmail`: where customers reach you
- `price`: must match the price in Stripe

## 2. Create the Stripe Payment Links

In the Stripe Dashboard, create a product called "Padel Day checkered padel tote" priced at $78, with `images/tote-studio.jpg` as its photo, then a Payment Link for it.

On the Payment Link:

- Turn on **Collect customers' addresses** (shipping address, United States only) so you know where to send the bag.
- Under **After payment**, choose **Don't show confirmation page** and redirect to:
  `https://goodfindsdaily.shop/thank-you?session_id={CHECKOUT_SESSION_ID}`
  The `{CHECKOUT_SESSION_ID}` part is filled in by Stripe and lets the page count each purchase once.

Paste it into `stripeLinks.bag` in `config.js`.

**Grip Club:** create a product "Grip Club – 10 overgrips every 2 months" with a recurring price of $18 billed every 2 months, and a Payment Link for it. Collect the shipping address and phone number, and add a custom dropdown field "Grip color" (White, Black, Mixed). Redirect to `https://goodfindsdaily.shop/thank-you?item=grips&session_id={CHECKOUT_SESSION_ID}` so the thank-you page shows the subscription message and sends Meta a `Subscribe` event instead of `Purchase`. Paste it into `gripClub.link`. Then turn on the customer portal (Settings > Billing > Customer portal), copy its login link into `manageSubscriptionLink`, and order each subscriber's next box from the supplier about 2 weeks before it renews.



## 3. Deploy to Vercel

Either:

- **Dashboard:** push this folder to a GitHub repo, then import it at vercel.com/new. Framework preset: **Other**. No build command, output directory is the root.
- **CLI:** run `npx vercel` in this folder, then `npx vercel --prod`.

The live domain is `goodfindsdaily.shop` (with `padelday.shop` redirecting to it) (Project > Settings > Domains). Point ads and the Stripe redirect URLs at it, not the `vercel.app` address, so the thank-you page can read the order.

## 4. Before running ads

- Use Meta's Pixel Helper browser extension to confirm `PageView`, `ViewContent`, `InitiateCheckout`, and (after a test purchase) `Purchase` fire.
- Make a real test purchase with a live link and refund it, so you know the redirect and the Purchase event work end to end.

## Fulfilling orders

Each Stripe payment shows the customer's shipping address. Place the AliExpress order for the tote to that address, then email the customer the tracking link.

## Notes

- The `Purchase` event fires from the browser on the thank-you page. That's fine for a test; if you scale, add Meta's Conversions API so purchases are tracked even when browsers block the Pixel.
- To swap photos, replace the files in `/images` and keep the same names.

## Pages

- `/` is the ocarina page (`index.html`, `ocarina.js`). Its price and Stripe link live under `ocarina` in `config.js`. `/ocarina` and the old `/tote` redirect to it.

**Ocarina checkout:** in Stripe, create two Payment Links, both with the after-payment redirect `https://www.goodfindsdaily.shop/thank-you?session_id={CHECKOUT_SESSION_ID}`:

- "12-hole ocarina" at `ocarina.price` ($29). Paste it into `ocarina.link`.
- "12-hole ocarina 2-pack" at `ocarina.bundle.price` ($49). Paste it into `ocarina.bundle.link`. The 2-pack option appears on the page once this is set.
- "12-hole ocarina: all 5 finishes" at `ocarina.all.price` ($119), in `ocarina.all.link`. Shows as "I want them all"; its client reference ID is `all-five`.

The finish(es) the buyer picked are sent as the checkout's client reference ID (`pine`, or `pine_black-gold` for a 2-pack). Find it on the payment in the Stripe Dashboard before ordering from the supplier.
