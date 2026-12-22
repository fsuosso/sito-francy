(function () {
  function decodeEmail(node) {
    var user = node.getAttribute("data-u");
    var domain = node.getAttribute("data-d");
    if (!user || !domain) return "";
    return user + "@" + domain;
  }

  function fillEmailLinks() {
    document.querySelectorAll("[data-u][data-d]").forEach(function (node) {
      var email = decodeEmail(node);
      if (!email) return;
      if (node.tagName === "A") {
        node.setAttribute("href", "mailto:" + email);
      }
      var visible = node.querySelector("[data-email-text]");
      if (visible) visible.textContent = email;
      else if (node.hasAttribute("data-email-text")) node.textContent = email;
    });
  }

  function setupFilters() {
    var group = document.querySelector("[data-filter-group]");
    var grid = document.querySelector("[data-product-grid]");
    if (!group || !grid) return;

    var buttons = Array.prototype.slice.call(group.querySelectorAll("[data-filter]"));
    var cards = Array.prototype.slice.call(grid.querySelectorAll("[data-category]"));

    function apply(filter) {
      buttons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-filter") === filter ? "true" : "false");
      });
      cards.forEach(function (card) {
        var cats = (card.getAttribute("data-category") || "").split(/\s+/);
        var show = filter === "tutti" || cats.indexOf(filter) !== -1;
        card.hidden = !show;
      });
    }

    group.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-filter]");
      if (!btn || !group.contains(btn)) return;
      apply(btn.getAttribute("data-filter"));
    });

    group.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
      var current = buttons.indexOf(document.activeElement);
      if (current < 0) return;
      event.preventDefault();
      var next = current;
      if (event.key === "ArrowRight") next = (current + 1) % buttons.length;
      if (event.key === "ArrowLeft") next = (current - 1 + buttons.length) % buttons.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = buttons.length - 1;
      buttons[next].focus();
    });
  }

  fillEmailLinks();
  setupFilters();
})();
