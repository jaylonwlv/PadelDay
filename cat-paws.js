// Cat paw thumb grips page: pick a color, 1 or 2 pairs, checkout and Pixel events.
(function () {
  var cfg = window.PADEL_DAY || {};
  var cp = cfg.catPaws || {};
  var two = cp.twoPairs || {};
  var price = Number(cp.price || 0);
  var twoPrice = Number(two.price || 0);
  var shipping = cp.shippingTime || cfg.shippingTime;
  var fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: cfg.currency || "USD" });
  function money(n) { return fmt.format(n).replace(/\.00$/, ""); }
  var PRODUCT_ID = "cat-paw-grips";
  var COLORS = [
    { id: "black", name: "Black" },
    { id: "white-black", name: "White & black" },
    { id: "white-pink", name: "White & pink" },
    { id: "pink", name: "Pink" },
    { id: "sky-blue", name: "Sky blue" },
    { id: "mint", name: "Mint" },
    { id: "white-blue", name: "White & blue" },
    { id: "beige", name: "Beige" },
    { id: "brown", name: "Brown" }
  ];
  var picks = [COLORS[0], COLORS[0]];
  var qty = 1;

  document.querySelectorAll("[data-shipping]").forEach(function (el) { el.textContent = shipping; });
  document.querySelectorAll("[data-email]").forEach(function (el) { el.href = "mailto:" + cfg.contactEmail; });

  var mainImage = document.getElementById("main-image");
  var thumbs = document.querySelectorAll(".thumb");
  var note = document.getElementById("gallery-note");
  function showPhoto(src, alt, noteText) {
    mainImage.src = src; mainImage.alt = alt;
    thumbs.forEach(function (t) { t.classList.toggle("is-active", t.dataset.src === src); });
    if (note) { note.textContent = noteText || ""; note.hidden = !noteText; }
  }
  thumbs.forEach(function (t) { t.addEventListener("click", function () { showPhoto(t.dataset.src, t.dataset.alt, t.dataset.note); }); });
  var buyButton = document.getElementById("buy-button");
  var msg = document.getElementById("checkout-msg");

  function total() { return qty === 2 ? twoPrice : price; }
  function chosen() { return qty === 2 ? picks : [picks[0]]; }
  function checkoutUrl() {
    var base = qty === 2 ? two.link : cp.link;
    if (!base) return "";
    var ref = chosen().map(function (c) { return c.id; }).join("_");
    return base + (base.indexOf("?") < 0 ? "?" : "&") + "client_reference_id=" + encodeURIComponent(ref);
  }
  function pickedText() {
    if (qty === 2) return picks[0] === picks[1] ? picks[0].name + " × 2" : picks[0].name + " + " + picks[1].name;
    return picks[0].name;
  }

  var grid = document.getElementById("finish-grid");
  var tiles = COLORS.map(function (c) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "finish-tile";
    b.innerHTML = '<span class="finish-img"><img alt="" width="360" height="360" loading="lazy"></span><span class="finish-name"></span><span class="finish-count" aria-hidden="true">×2</span>';
    b.querySelector("img").src = "/images/paw-" + c.id + ".jpg";
    b.querySelector(".finish-name").textContent = c.name;
    b.addEventListener("click", function () {
      picks = qty === 2 ? [picks[1], c] : [c, c];
      showPhoto("/images/paws-" + c.id + "-lg.jpg", c.name + " cat paw thumb grip");
      refresh();
      window.pdEvent && window.pdEvent("finish_picked", { product: PRODUCT_ID, finish: c.id, pack: qty });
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
      t.el.setAttribute("aria-label", t.c.name + (n === 2 ? ", 2 selected" : ""));
    });
    document.getElementById("finish-legend-text").textContent = qty === 2 ? "Pick 2 colors:" : "Pick a color:";
    document.getElementById("finish-picked").textContent = pickedText();
    document.getElementById("finish-hint").hidden = qty !== 2;
    document.getElementById("price-unit").textContent = qty === 2 ? "for 2 pairs (4 grips)" : "for 1 pair (2 grips)";
    document.querySelectorAll("[data-price]").forEach(function (el) { el.textContent = money(total()); });
    document.getElementById("sticky-color").textContent = qty === 2 ? "2 pairs" : picks[0].name + ", 1 pair";
    buyButton.textContent = "Buy now – " + money(total());
    buyButton.href = checkoutUrl() || "#";
    msg.hidden = true;
  }

  var packs = document.getElementById("packs");
  if (two.link && twoPrice) {
    document.querySelector('[data-pack-price="1"]').textContent = money(price);
    document.querySelector('[data-pack-price="2"]').textContent = money(twoPrice);
    document.getElementById("pack-save").textContent = "Save " + money(price * 2 - twoPrice);
    packs.querySelectorAll("input").forEach(function (r) {
      r.addEventListener("change", function () {
        qty = Number(r.value);
        if (qty !== 2) picks = [picks[1], picks[1]];
        refresh();
        window.pdEvent && window.pdEvent("pack_chosen", { product: PRODUCT_ID, pack: qty });
      });
    });
  } else {
    packs.hidden = true;
  }
  refresh();

  buyButton.addEventListener("click", function (e) {
    var url = checkoutUrl();
    if (!url) {
      e.preventDefault();
      msg.textContent = "Checkout isn't connected yet. Add the cat paws' Stripe Payment Link in config.js.";
      msg.hidden = false;
      return;
    }
    var order = { type: "cat-paws", value: total(), ids: [PRODUCT_ID], n: qty, finishes: chosen().map(function (c) { return c.id; }), shipping: shipping };
    try { sessionStorage.setItem("pd_order", JSON.stringify(order)); } catch (err) {}
    var event = { value: total(), currency: cfg.currency, content_ids: [PRODUCT_ID], content_type: "product", num_items: qty };
    window.pdTrack("AddToCart", event);
    window.pdTrack("InitiateCheckout", event);
    if (window.pdTrackingOn && !(e.metaKey || e.ctrlKey || e.shiftKey)) {
      e.preventDefault();
      setTimeout(function () { window.location.href = url; }, 300);
    }
  });

  // Arrival window from the shipping estimate, e.g. "10–20 days" -> "Dec 25 – Jan 4".
  var days = String(shipping || "").match(/(\d+)\D+(\d+)/);
  if (days) {
    var day = function (n) { var x = new Date(); x.setDate(x.getDate() + Number(n)); return x; };
    var short = function (d) { return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }); };
    var range = short(day(days[1])) + " – " + short(day(days[2]));
    document.getElementById("eta-dates").textContent = range;
    document.querySelectorAll("[data-eta-faq]").forEach(function (el) { el.textContent = "Order today and it should arrive between " + range + "."; });
    var now = new Date(), xmas = new Date(now.getFullYear(), 11, 25);
    if (now < xmas && day(days[1]) >= xmas) document.getElementById("holiday-note").hidden = false;
  }

  document.querySelectorAll(".faq details").forEach(function (det) {
    det.addEventListener("toggle", function () {
      if (det.open && window.pdEvent) window.pdEvent("faq_opened", { product: PRODUCT_ID, question: det.querySelector("summary").textContent.trim() });
    });
  });

  window.pdTrack("ViewContent", { value: price, currency: cfg.currency, content_ids: [PRODUCT_ID], content_type: "product" });

  var sticky = document.getElementById("sticky-buy");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) { sticky.classList.toggle("is-visible", !entries[0].isIntersecting); }).observe(buyButton);
  }
})();
