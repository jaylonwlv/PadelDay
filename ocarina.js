// Ocarina page: 1 or 2-pack, finish picker(s), gallery, checkout and Pixel events.
(function () {
  var cfg = window.PADEL_DAY || {};
  var oc = cfg.ocarina || {};
  var bundle = oc.bundle || {};
  var price = Number(oc.price || 0);
  var bundlePrice = Number(bundle.price || 0);
  var all = oc.all || {};
  var allPrice = Number(all.price || 0);
  var fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: cfg.currency || "USD" });
  function money(n) { return fmt.format(n).replace(/\.00$/, ""); }
  var PRODUCT_ID = "ocarina-12";
  var COLORS = [
    { id: "pine", name: "Pine", tile: "/images/finish-pine.jpg", img: "/images/ocarina-pine.jpg", alt: "Pine finish ocarina" },
    { id: "walnut", name: "Walnut", tile: "/images/finish-walnut.jpg", img: "/images/ocarina-walnut.jpg", alt: "Walnut finish ocarina" },
    { id: "black-gold", name: "Black & gold", tile: "/images/finish-black-gold.jpg", img: "/images/ocarina-black.jpg", alt: "Black and gold ocarina" },
    { id: "white", name: "Pearl white", tile: "/images/finish-white.jpg", img: "/images/ocarina-white.jpg", alt: "White ocarina" },
    { id: "blue-floral", name: "Blue floral", tile: "/images/finish-blue-floral.jpg", img: "/images/ocarina-blue.jpg", alt: "White ocarina with a blue floral pattern" }
  ];
  // picks[0] is the single choice; for a 2-pack, picks holds both (can be the same finish twice).
  var picks = [COLORS[0], COLORS[0]];
  var qty = 1;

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

  var buyButton = document.getElementById("buy-button");
  var msg = document.getElementById("checkout-msg");

  // The finish(es) go to Stripe as the client reference ID, e.g. "pine" or "pine_walnut".
  function checkoutUrl() {
    var base = qty === 5 ? all.link : qty === 2 ? bundle.link : ((oc.colorLinks || {})[picks[0].id] || oc.link);
    if (!base) return "";
    var ref = qty === 5 ? "all-five" : (qty === 2 ? [picks[0].id, picks[1].id] : [picks[0].id]).join("_");
    return base + (base.indexOf("?") < 0 ? "?" : "&") + "client_reference_id=" + encodeURIComponent(ref);
  }
  function total() { return qty === 5 ? allPrice : qty === 2 ? bundlePrice : price; }
  function chosen() { return qty === 5 ? COLORS : qty === 2 ? picks : [picks[0]]; }
  function pickedText() {
    if (qty === 5) return "";
    if (qty === 2) return picks[0] === picks[1] ? picks[0].name + " \u00d7 2" : picks[0].name + " + " + picks[1].name;
    return picks[0].name;
  }

  // Finish tiles: one picker for 1, 2 or all 5
  var grid = document.getElementById("finish-grid");
  var tiles = COLORS.map(function (c) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "finish-tile"; b.dataset.id = c.id;
    b.innerHTML = '<span class="finish-img"><img alt="" width="360" height="360" loading="lazy"></span><span class="finish-name"></span><span class="finish-count" aria-hidden="true">\u00d72</span>';
    b.querySelector("img").src = c.tile;
    b.querySelector(".finish-name").textContent = c.name;
    b.addEventListener("click", function () {
      if (qty === 5) return;
      if (qty === 2) picks = [picks[1], c]; else picks = [c, c];
      showPhoto(c.img, c.alt);
      refresh();
      window.pdEvent && window.pdEvent("finish_picked", { finish: c.id, pack: qty });
    });
    grid.appendChild(b);
    return { el: b, c: c };
  });

  function refresh() {
    var sel = chosen();
    tiles.forEach(function (t) {
      var n = sel.filter(function (c) { return c === t.c; }).length;
      t.el.setAttribute("aria-pressed", n ? "true" : "false");
      t.el.classList.toggle("is-double", n === 2);
      t.el.disabled = qty === 5;
      t.el.setAttribute("aria-label", t.c.name + (n === 2 ? ", 2 selected" : ""));
    });
    document.getElementById("finish-legend").firstChild.textContent = qty === 5 ? "Every finish included" : qty === 2 ? "Pick your 2: " : "Pick your finish: ";
    document.getElementById("finish-picked").textContent = pickedText();
    document.getElementById("finish-hint").hidden = qty !== 2;
    document.querySelectorAll("[data-price]").forEach(function (el) { el.textContent = money(total()); });
    document.getElementById("sticky-color").textContent = qty === 5 ? "All 5 ocarinas" : qty === 2 ? "2 ocarinas" : "Ocarina, " + picks[0].name;
    buyButton.textContent = (qty === 5 ? "Get all 5 – " : qty === 2 ? "Get both – " : "Get the ocarina – ") + money(total());
    buyButton.href = checkoutUrl() || "#";
    msg.hidden = true;
  }

  // How many: the 2-pack and set of 5 only show once their Stripe links are set
  if (bundle.link && bundlePrice) {
    var packs = document.getElementById("packs");
    packs.hidden = false;
    document.querySelector('[data-pack-price="1"]').textContent = money(price);
    document.querySelector('[data-pack-price="2"]').textContent = money(bundlePrice);
    var save = price * 2 - bundlePrice;
    document.getElementById("pack-save").textContent = "Save " + money(save);
    document.getElementById("pack-save").hidden = save <= 0;
    if (all.link && allPrice) {
      document.getElementById("pack-all").hidden = false;
      document.querySelector('[data-pack-price="5"]').textContent = money(allPrice);
      document.getElementById("pack-save-5").textContent = "Save " + money(price * 5 - allPrice);
    }
    packs.querySelectorAll("input").forEach(function (r) {
      r.addEventListener("change", function () {
        qty = Number(r.value);
        if (qty !== 2) picks = [picks[1], picks[1]];
        refresh();
        if (qty === 5) showPhoto("/images/ocarina-all-five.jpg", "All five ocarina finishes together");
        window.pdEvent && window.pdEvent("pack_chosen", { pack: qty });
      });
    });
  }
  refresh();

  buyButton.addEventListener("click", function (e) {
    var url = checkoutUrl();
    if (!url) {
      e.preventDefault();
      msg.textContent = "Checkout isn't connected yet. Add the ocarina's Stripe Payment Link in config.js.";
      msg.hidden = false;
      return;
    }
    var order = { type: "ocarina", value: total(), ids: [PRODUCT_ID], n: qty, finishes: qty === 5 ? COLORS.map(function (c) { return c.id; }) : picks.slice(0, qty).map(function (c) { return c.id; }) };
    try { sessionStorage.setItem("pd_order", JSON.stringify(order)); } catch (err) {}
    var event = { value: total(), currency: cfg.currency, content_ids: [PRODUCT_ID], content_type: "product", num_items: qty };
    window.pdTrack("AddToCart", event);
    window.pdTrack("InitiateCheckout", event);
    if (window.pdTrackingOn && !(e.metaKey || e.ctrlKey || e.shiftKey)) {
      e.preventDefault();
      setTimeout(function () { window.location.href = url; }, 300);
    }
  });

  // "Delivers by" uses the latest date in the shipping estimate from config.js.
  var days = String(cfg.shippingTime || "").match(/(\d+)\D+(\d+)/);
  if (days) {
    var day = function (n, opts) { var x = new Date(); x.setDate(x.getDate() + Number(n)); return x.toLocaleDateString("en-US", opts); };
    document.getElementById("eta-dates").textContent = day(days[2], { weekday: "short", month: "short", day: "numeric" });
    var range = day(days[1], { month: "short", day: "numeric" }) + " \u2013 " + day(days[2], { month: "short", day: "numeric" });
    document.querySelectorAll("[data-eta-faq]").forEach(function (el) { el.textContent = "Order today and it should arrive between " + range + "."; });
    // Only while the latest delivery date could land after Christmas.
    var now = new Date(), xmas = new Date(now.getFullYear(), 11, 25);
    var latest = new Date(); latest.setDate(latest.getDate() + Number(days[2]));
    if (now < xmas && latest > xmas) document.getElementById("holiday-note").hidden = false;
  }

  // Which questions people open tells us which worries cost sales.
  document.querySelectorAll(".faq details").forEach(function (det) {
    det.addEventListener("toggle", function () {
      if (det.open && window.pdEvent) window.pdEvent("faq_opened", { question: det.querySelector("summary").textContent.trim() });
    });
  });

  window.pdTrack("ViewContent", { value: price, currency: cfg.currency, content_ids: [PRODUCT_ID], content_type: "product" });

  var sticky = document.getElementById("sticky-buy");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) { sticky.classList.toggle("is-visible", !entries[0].isIntersecting); }).observe(buyButton);
  }
})();
