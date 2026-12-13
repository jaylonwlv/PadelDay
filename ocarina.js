// Ocarina page: finish picker, gallery, checkout and Pixel events.
(function () {
  var cfg = window.PADEL_DAY || {};
  var oc = cfg.ocarina || {};
  var price = Number(oc.price || 0);
  var fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: cfg.currency || "USD" });
  function money(n) { return fmt.format(n).replace(/\.00$/, ""); }
  var PRODUCT_ID = "ocarina-12";
  var COLORS = [
    { id: "pine", name: "Pine", swatch: "#E6CFA0", img: "/images/ocarina-pine.jpg", alt: "Pine finish ocarina" },
    { id: "walnut", name: "Walnut", swatch: "#7A5236", img: "/images/ocarina-walnut.jpg", alt: "Walnut finish ocarina" },
    { id: "black-gold", name: "Black & gold", swatch: "linear-gradient(135deg,#17181A 55%,#C9A646)", img: "/images/ocarina-black.jpg", alt: "Black and gold ocarina" },
    { id: "white", name: "Pearl white", swatch: "#F4F4F6", img: "/images/ocarina-white.jpg", alt: "White ocarina" },
    { id: "blue-floral", name: "Blue floral", swatch: "radial-gradient(circle,#2B4FA8 0 34%,#fff 37%)", img: "/images/ocarina-blue.jpg", alt: "White ocarina with a blue floral pattern" }
  ];
  var color = COLORS[0];

  document.querySelectorAll("[data-shipping]").forEach(function (el) { el.textContent = cfg.shippingTime; });
  document.querySelectorAll("[data-email]").forEach(function (el) { el.href = "mailto:" + cfg.contactEmail; });
  document.querySelectorAll("[data-price]").forEach(function (el) { el.textContent = money(price); });

  // Gallery
  var mainImage = document.getElementById("main-image");
  var thumbs = document.querySelectorAll(".thumb");
  function showPhoto(src, alt) {
    mainImage.src = src; mainImage.alt = alt;
    thumbs.forEach(function (t) { t.classList.toggle("is-active", t.dataset.src === src); });
  }
  thumbs.forEach(function (t) { t.addEventListener("click", function () { showPhoto(t.dataset.src, t.dataset.alt); }); });

  // Finish picker
  var row = document.getElementById("swatch-row");
  var buyButton = document.getElementById("buy-button");
  var msg = document.getElementById("checkout-msg");
  function linkFor(c) { return (oc.colorLinks || {})[c.id] || oc.link || ""; }
  function pick(c, show) {
    color = c;
    document.getElementById("color-name").textContent = c.name;
    document.getElementById("sticky-color").textContent = "Ocarina, " + c.name;
    row.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.id === c.id ? "true" : "false"); });
    buyButton.href = linkFor(c) || "#";
    buyButton.textContent = "Get the ocarina – " + money(price);
    msg.hidden = true;
    if (show) showPhoto(c.img, c.alt);
  }
  COLORS.forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "finish-dot"; b.dataset.id = c.id;
    b.setAttribute("aria-label", c.name); b.title = c.name;
    b.style.background = c.swatch;
    b.addEventListener("click", function () { pick(c, true); });
    row.appendChild(b);
  });
  pick(color, false);

  buyButton.addEventListener("click", function (e) {
    var url = linkFor(color);
    if (!url) {
      e.preventDefault();
      msg.textContent = "Checkout isn't connected yet. Add the ocarina's Stripe Payment Link in config.js.";
      msg.hidden = false;
      return;
    }
    var order = { type: "ocarina", value: price, ids: [PRODUCT_ID], n: 1, color: color.id };
    try { sessionStorage.setItem("pd_order", JSON.stringify(order)); } catch (err) {}
    var event = { value: price, currency: cfg.currency, content_ids: [PRODUCT_ID], content_type: "product", num_items: 1 };
    window.pdTrack("AddToCart", event);
    window.pdTrack("InitiateCheckout", event);
    if (window.pdTrackingOn && !(e.metaKey || e.ctrlKey || e.shiftKey)) {
      e.preventDefault();
      setTimeout(function () { window.location.href = url; }, 300);
    }
  });

  window.pdTrack("ViewContent", { value: price, currency: cfg.currency, content_ids: [PRODUCT_ID], content_type: "product" });

  var sticky = document.getElementById("sticky-buy");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) { sticky.classList.toggle("is-visible", !entries[0].isIntersecting); }).observe(buyButton);
  }
})();
