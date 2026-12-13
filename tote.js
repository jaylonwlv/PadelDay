(function () {
  var cfg = window.PADEL_DAY || {};
  var links = cfg.stripeLinks || {};
  var gift = cfg.freeGift || {};
  var price = Number(cfg.price || 0);
  var giftValue = Number(gift.value || 0);
  var drop = cfg.gripClub || {};
  var fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: cfg.currency || "USD" });
  function money(n) { return fmt.format(n).replace(/\.00$/, ""); }

  // Fill shared values from config.js
  document.querySelectorAll("[data-shipping]").forEach(function (el) { el.textContent = cfg.shippingTime; });
  document.querySelectorAll("[data-email]").forEach(function (el) { el.href = "mailto:" + cfg.contactEmail; });
  document.querySelectorAll("[data-gift-name]").forEach(function (el) { el.textContent = gift.name; });
  document.querySelectorAll("[data-gift-value]").forEach(function (el) { el.textContent = money(giftValue); });
  if (gift.enabled) {
    document.getElementById("gift").hidden = false;
    document.getElementById("gift-pill").hidden = false;
  }
  // Grip Club subscription: only shown once its Stripe link is set.
  if (drop.link) {
    document.getElementById("grip-club").hidden = false;
    document.querySelectorAll("[data-club-name]").forEach(function (el) { el.textContent = drop.name; });
    document.querySelectorAll("[data-drop-faq]").forEach(function (el) { el.hidden = false; });
    document.querySelectorAll("[data-drop-price]").forEach(function (el) { el.textContent = money(drop.price); });
    document.querySelectorAll("[data-drop-every]").forEach(function (el) { el.textContent = drop.every; });
    document.querySelectorAll("[data-drop-grips]").forEach(function (el) { el.textContent = drop.grips; });
    document.querySelectorAll("[data-drop-each]").forEach(function (el) { el.textContent = fmt.format(drop.price / drop.grips); });
    var dropButton = document.getElementById("drop-button");
    dropButton.href = drop.link;
    dropButton.textContent = "Join " + drop.name + " – " + money(drop.price);
    dropButton.addEventListener("click", function (e) {
      checkout(e, drop.link, { type: "subscription", value: Number(drop.price), ids: ["grip-club"], n: 1 });
    });
  }
  if (cfg.manageSubscriptionLink) {
    document.querySelectorAll("[data-manage-sub]").forEach(function (el) { el.href = cfg.manageSubscriptionLink; el.hidden = false; });
  }

  // Sends the cart events, remembers the order for the thank-you page, then goes to Stripe.
  function checkout(e, url, order) {
    try { sessionStorage.setItem("pd_order", JSON.stringify(order)); } catch (err) {}
    var event = { value: order.value, currency: cfg.currency, content_ids: order.ids, content_type: "product", num_items: order.n };
    window.pdTrack("AddToCart", event);
    window.pdTrack("InitiateCheckout", event);
    // Give the Pixel a moment to send before leaving for Stripe, or the browser can cancel it.
    // Ctrl/Cmd-click still opens Stripe in a new tab, so leave those alone.
    if (window.pdTrackingOn && !(e.metaKey || e.ctrlKey || e.shiftKey)) {
      e.preventDefault();
      setTimeout(function () { window.location.href = url; }, 300);
    }
  }

  // Gallery
  var mainImage = document.getElementById("main-image");
  var thumbs = document.querySelectorAll(".thumb");
  function showPhoto(src, alt) {
    mainImage.src = src; mainImage.alt = alt;
    thumbs.forEach(function (t) { t.classList.toggle("is-active", t.dataset.src === src); });
  }
  thumbs.forEach(function (t) {
    t.addEventListener("click", function () { showPhoto(t.dataset.src, t.dataset.alt); });
  });

  // One product. PRODUCT_ID is what Meta sees in every event.
  var PRODUCT_ID = "padel-tote";
  var buyButton = document.getElementById("buy-button");
  var msg = document.getElementById("checkout-msg");
  document.querySelectorAll("[data-price]").forEach(function (el) { el.textContent = money(price); });
  buyButton.textContent = "Buy the tote – " + money(price);
  buyButton.href = links.bag || "#";

  // Checkout
  buyButton.addEventListener("click", function (e) {
    if (!links.bag) {
      e.preventDefault();
      msg.textContent = "Checkout isn't connected yet. Add your Stripe Payment Link in config.js.";
      msg.hidden = false;
      return;
    }
    // Clicking Buy adds the bag to the cart and starts checkout, so checkout() sends both events.
    checkout(e, links.bag, { type: "bag", value: price, ids: [PRODUCT_ID], n: 1 });
  });

  // Same ID as the cart and purchase events so Meta can connect them.
  window.pdTrack("ViewContent", { value: price, currency: cfg.currency, content_ids: [PRODUCT_ID], content_type: "product" });

  // Sticky buy bar appears once the main buy button scrolls out of view
  var sticky = document.getElementById("sticky-buy");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      sticky.classList.toggle("is-visible", !entries[0].isIntersecting);
    }).observe(buyButton);
  }
})();
