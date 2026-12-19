// Drop sign-up. Each email is saved in PostHog as a person (with an "email" property)
// plus a "drop_signup" event. It's sent through /ingest on this site (see vercel.json)
// so ad blockers that block PostHog don't lose sign-ups.
(function () {
  var cfg = window.PADEL_DAY || {};
  var KEY = "phc_tXiUDjUhUZ8gqy8ti5LoDXZgU9PhiJhg5nAVPUKBwkdY";
  document.querySelectorAll("[data-email]").forEach(function (el) { el.href = "mailto:" + cfg.contactEmail; });

  var form = document.getElementById("drop-form");
  var input = document.getElementById("drop-email");
  var button = document.getElementById("drop-submit");
  var err = document.getElementById("drop-error");
  var done = document.getElementById("drop-done");

  var screen = document.getElementById("screen");
  var waitHp = document.getElementById("wait-hp");
  var waitBar = document.getElementById("wait-bar");
  var timerEl = document.getElementById("drop-timer");
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The Wait's health bar: typing an email chips away at it, signing up knocks it out.
  function setWait(pct) {
    if (!waitHp) return;
    waitHp.style.width = pct + "%";
    waitHp.classList.toggle("is-low", pct <= 30);
    if (waitBar && !still) { waitBar.classList.remove("is-hit"); void waitBar.offsetWidth; waitBar.classList.add("is-hit"); }
  }
  input.addEventListener("input", function () {
    var v = input.value.trim();
    var pct = 100 - Math.min(v.length * 3, 45) - (v.indexOf("@") > 0 ? 15 : 0) - (/\.[^.@\s]{2,}$/.test(v) ? 10 : 0);
    setWait(Math.max(pct, 30));
  });

  // Round timer: counts down from 99 and starts over.
  var t = 99, ticking = null;
  if (timerEl && !still) {
    ticking = setInterval(function () { t = t <= 0 ? 99 : t - 1; timerEl.textContent = t < 10 ? "0" + t : t; }, 1000);
  }

  function showError(text) { err.textContent = text; err.hidden = false; input.focus(); }
  function knockout(animate) {
    setWait(0);
    if (ticking) clearInterval(ticking);
    form.hidden = true; done.hidden = false;
    if (animate && screen && !still) screen.classList.add("is-ko");
  }
  function finish() {
    knockout(true);
    try { localStorage.setItem("gfd_drop_signed_up", "1"); } catch (e) {}
  }
  try { if (localStorage.getItem("gfd_drop_signed_up") === "1") knockout(false); } catch (e) {}

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = input.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { showError("Invalid input! Check your email and try again."); return; }
    err.hidden = true;
    button.disabled = true; button.textContent = "Loading\u2026";

    var anon = null;
    try { anon = window.posthog && window.posthog.get_distinct_id && window.posthog.get_distinct_id(); } catch (x) {}
    var props = { site: "goodfindsdaily", email: email, source: new URLSearchParams(location.search).get("utm_source") || document.referrer || "direct", $set: { email: email }, $set_once: { first_drop_signup: new Date().toISOString() } };
    if (anon && typeof anon === "string" && anon !== email) props.$anon_distinct_id = anon;

    fetch("/ingest/i/v0/e", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: KEY, event: "drop_signup", distinct_id: email, properties: props }),
      keepalive: true
    }).then(function (r) {
      if (!r.ok) throw new Error("status " + r.status);
      finish();
      try { if (window.fbq) window.fbq("track", "Lead"); } catch (x) {}
    }).catch(function () {
      button.disabled = false; button.textContent = "Press start";
      showError("Connection lost. Press start to try again.");
    });
  });
})();
