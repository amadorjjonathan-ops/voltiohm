// Spanish or English: the visitor's choice, else their browser language.
(function () {
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "en").toLowerCase().indexOf("es") === 0 ? "es" : "en");
  function apply(l) {
    document.documentElement.lang = l;
    var buttons = document.querySelectorAll(".lang button");
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute("aria-pressed", buttons[i].dataset.set === l ? "true" : "false");
    var t = document.querySelector("title[data-" + l + "]");
    if (t) document.title = t.getAttribute("data-" + l);
  }
  apply(lang);
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".lang button");
    if (!b) return;
    apply(b.dataset.set);
    try { localStorage.setItem("lang", b.dataset.set); } catch (err) {}
  });
})();
