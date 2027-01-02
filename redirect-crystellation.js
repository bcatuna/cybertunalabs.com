/* Static redirect for the former /cosmic-weave/ legal pages (GitHub Pages cannot send a 301). */
(function () {
  var map = {
    "/cosmic-weave/privacy": "/crystellation/privacy/",
    "/cosmic-weave/privacy/": "/crystellation/privacy/",
    "/cosmic-weave/privacy/index.html": "/crystellation/privacy/",
    "/cosmic-weave/terms": "/crystellation/terms/",
    "/cosmic-weave/terms/": "/crystellation/terms/",
    "/cosmic-weave/terms/index.html": "/crystellation/terms/"
  };
  var to = map[window.location.pathname];
  if (to) window.location.replace(to + window.location.search + window.location.hash);
})();
