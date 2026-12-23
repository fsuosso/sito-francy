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
      if (node.tagName === "A") node.setAttribute("href", "mailto:" + email);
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
        card.hidden = !(filter === "tutti" || cats.indexOf(filter) !== -1);
      });
    }

    group.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-filter]");
      if (!btn || !group.contains(btn)) return;
      apply(btn.getAttribute("data-filter"));
    });

    group.addEventListener("keydown", function (event) {
      if (["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(event.key) === -1) return;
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

  function setupTabs() {
    var root = document.querySelector("[data-tabs]");
    if (!root) return;
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));

    function activate(tab) {
      tabs.forEach(function (item) {
        var selected = item === tab;
        item.setAttribute("aria-selected", selected ? "true" : "false");
        item.tabIndex = selected ? 0 : -1;
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.id !== tab.getAttribute("aria-controls");
      });
    }

    root.querySelector('[role="tablist"]').addEventListener("click", function (event) {
      var tab = event.target.closest('[role="tab"]');
      if (tab) activate(tab);
    });

    root.querySelector('[role="tablist"]').addEventListener("keydown", function (event) {
      var current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      var next = current;
      if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      tabs[next].focus();
      activate(tabs[next]);
    });
  }

  function setupReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("is-in"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  fillEmailLinks();
  setupFilters();
  setupTabs();
  setupReveal();
})();
