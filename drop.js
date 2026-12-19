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

  function showError(text) { err.textContent = text; err.hidden = false; input.focus(); }
  function finish() {
    form.hidden = true; done.hidden = false;
    try { localStorage.setItem("gfd_drop_signed_up", "1"); } catch (e) {}
  }
  try { if (localStorage.getItem("gfd_drop_signed_up") === "1") { form.hidden = true; done.hidden = false; } } catch (e) {}

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = input.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { showError("That email doesn't look right. Mind checking it?"); return; }
    err.hidden = true;
    button.disabled = true; button.textContent = "Signing you up\u2026";

    var anon = null;
    try { anon = window.posthog && window.posthog.get_distinct_id && window.posthog.get_distinct_id(); } catch (x) {}
    var props = { site: "goodfindsdaily", email: email, source: new URLSearchParams(location.search).get("utm_source") || document.referrer || "direct", $set: { email: email }, $set_once: { first_drop_signup: new Date().toISOString() } };
    if (anon && typeof anon === "string" && anon !== email) props.$anon_distinct_id = anon;

    fetch("/ingest/i/v0/e/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: KEY, event: "drop_signup", distinct_id: email, properties: props }),
      keepalive: true
    }).then(function (r) {
      if (!r.ok) throw new Error("status " + r.status);
      finish();
      try { if (window.fbq) window.fbq("track", "Lead"); } catch (x) {}
    }).catch(function () {
      button.disabled = false; button.textContent = "Notify me";
      showError("Something went wrong. Please try again.");
    });
  });
})();
