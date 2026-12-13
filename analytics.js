// PostHog analytics (US cloud). The PostHog project is shared with another app,
// so every event from this site carries site: "goodfindsdaily". Filter on that in PostHog.
(function () {
  var KEY = "phc_tXiUDjUhUZ8gqy8ti5LoDXZgU9PhiJhg5nAVPUKBwkdY";
  window.pdEvent = function () {};
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister identify alias set_config reset opt_in_capturing opt_out_capturing has_opted_out_capturing get_distinct_id get_property startSessionRecording stopSessionRecording".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  window.posthog.init(KEY, {
    api_host: "https://us.i.posthog.com",
    person_profiles: "identified_only",
    capture_pageview: true,
    capture_pageleave: true,
  });
  window.posthog.register({ site: "goodfindsdaily" });
  window.pdEvent = function (name, props) { window.posthog.capture(name, props || {}); };

  // Mirror the Meta Pixel funnel events into PostHog with readable names.
  var NAMES = { ViewContent: "product_viewed", AddToCart: "add_to_cart", InitiateCheckout: "checkout_started", Purchase: "purchase", Subscribe: "subscribe" };
  var pixelTrack = window.pdTrack || function () {};
  window.pdTrack = function (event, data, opts) {
    pixelTrack(event, data, opts);
    var d = data || {};
    window.pdEvent(NAMES[event] || event, { value: d.value, currency: d.currency, items: d.num_items, product: (d.content_ids || [])[0] });
  };
})();
