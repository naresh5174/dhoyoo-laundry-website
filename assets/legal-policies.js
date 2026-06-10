(function () {
  const routes = {
    privacy: "/privacy.html",
    terms: "/terms.html",
    cookies: "/cookies.html",
  };

  function bindFooterLinks() {
    document.querySelectorAll("footer a").forEach((link) => {
      const label = (link.textContent || "").trim().toLowerCase();
      if (link.dataset.legalBound === "true") return;

      let target = "";
      if (label === "privacy") target = routes.privacy;
      if (label === "terms") target = routes.terms;
      if (label === "cookies") target = routes.cookies;
      if (!target) return;

      link.dataset.legalBound = "true";
      link.setAttribute("href", target);
    });
  }

  function connectLegalLinks() {
    bindFooterLinks();
  }

  window.addEventListener("load", () => {
    connectLegalLinks();
    setTimeout(connectLegalLinks, 500);
    setTimeout(connectLegalLinks, 1400);
  });

  new MutationObserver(connectLegalLinks).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
