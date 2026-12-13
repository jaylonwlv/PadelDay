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
    { id: "pine", name: "Pine", swatch: "#E6CFA0", img: "/images/ocarina-pine.jpg", alt: "Pine finish ocarina" },
    { id: "walnut", name: "Walnut", swatch: "#7A5236", img: "/images/ocarina-walnut.jpg", alt: "Walnut finish ocarina" },
    { id: "black-gold", name: "Black & gold", swatch: "linear-gradient(135deg,#17181A 55%,#C9A646)", img: "/images/ocarina-black.jpg", alt: "Black and gold ocarina" },
    { id: "white", name: "Pearl white", swatch: "#F4F4F6", img: "/images/ocarina-white.jpg", alt: "White ocarina" },
    { id: "blue-floral", name: "Blue floral", swatch: "radial-gradient(circle,#2B4FA8 0 34%,#fff 37%)", img: "/images/ocarina-blue.jpg", alt: "White ocarina with a blue floral pattern" }
  ];
  var picks = [COLORS[0], COLORS[1]];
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
  function refresh() {
    document.getElementById("color-name").textContent = picks[0].name;
    document.getElementById("color-name-2").textContent = picks[1].name;
    document.getElementById("finish-label-1").textContent = qty === 2 ? "First finish" : "Finish";
    document.getElementById("finish-2").hidden = qty !== 2;
    document.getElementById("finish-1").hidden = qty === 5;
    document.querySelectorAll("[data-price]").forEach(function (el) { el.textContent = money(total()); });
    document.getElementById("sticky-color").textContent = qty === 5 ? "All 5 finishes" : qty === 2 ? "2 ocarinas" : "Ocarina, " + picks[0].name;
    buyButton.textContent = (qty === 5 ? "I want them all – " : qty === 2 ? "Get both – " : "Get the ocarina – ") + money(total());
    buyButton.href = checkoutUrl() || "#";
    msg.hidden = true;
  }

  // Finish pickers: one, or two for the 2-pack
  function buildRow(rowId, slot) {
    var row = document.getElementById(rowId);
    COLORS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "finish-dot"; b.dataset.id = c.id;
      b.setAttribute("aria-label", c.name); b.title = c.name;
      b.style.background = c.swatch;
      b.addEventListener("click", function () {
        picks[slot] = c;
        row.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.id === c.id ? "true" : "false"); });
        showPhoto(c.img, c.alt);
        refresh();
        window.pdEvent && window.pdEvent("finish_picked", { finish: c.id, slot: slot + 1 });
      });
      b.setAttribute("aria-pressed", picks[slot].id === c.id ? "true" : "false");
      row.appendChild(b);
    });
  }
  buildRow("swatch-row", 0);
  buildRow("swatch-row-2", 1);

  // 1 or 2: the 2-pack only shows once its Stripe link is set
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
        qty = Number(r.value); refresh();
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

  // Real delivery window from today, e.g. "Dec 20 – Dec 27", based on the shipping estimate in config.js.
  var days = String(cfg.shippingTime || "").match(/(\d+)\D+(\d+)/);
  if (days) {
    var d = function (n) { var x = new Date(); x.setDate(x.getDate() + Number(n)); return x.toLocaleDateString("en-US", { month: "short", day: "numeric" }); };
    var range = d(days[1]) + " – " + d(days[2]);
    document.getElementById("eta-dates").textContent = range;
    // Only while the latest delivery date could land after Christmas.
    var now = new Date(), xmas = new Date(now.getFullYear(), 11, 25);
    var latest = new Date(); latest.setDate(latest.getDate() + Number(days[2]));
    if (now < xmas && latest > xmas) document.getElementById("holiday-note").hidden = false;
    document.querySelectorAll("[data-eta-faq]").forEach(function (el) { el.textContent = "Order today and it should arrive between " + range + "."; });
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
