(function () {
  var root = document.documentElement;
  if (window.self === window.top) {
    root.classList.remove("framed");
    return;
  }
  root.classList.add("framed");
  try {
    window.top.location = window.self.location;
  } catch (err) {
    /* Cross-origin framing cannot rewrite the parent URL. CSS keeps the page hidden. */
  }
})();
