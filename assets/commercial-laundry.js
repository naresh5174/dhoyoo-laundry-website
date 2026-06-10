(function () {
  const sectionId = "commercial-laundry";

  function scrollToCommercial() {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });

    const header = document.querySelector("header");
    const menuIsOpen = (header?.textContent || "").includes("Get In Touch");
    const toggle = header?.querySelector('button[aria-label="Toggle menu"]');
    if (menuIsOpen && toggle) {
      setTimeout(() => toggle.click(), 80);
    }
  }

  function createSection() {
    if (document.getElementById(sectionId)) return;

    const section = document.createElement("section");
    section.id = sectionId;
    section.className = "commercial-laundry-section";
    section.innerHTML = `
      <div class="commercial-laundry-inner">
        <div>
          <p class="commercial-laundry-kicker">Business Laundry Solutions</p>
          <h2>Commercial Laundry</h2>
          <p class="commercial-laundry-copy">
            Reliable laundry care for salons, spas, offices, gyms, clinics, restaurants, and serviced apartments.
            Dhoyoo handles bulk washing, drying, pressing, folding, and scheduled pickup with consistent quality.
          </p>
        </div>
        <div class="commercial-laundry-layout">
          <figure class="commercial-laundry-visual">
            <img src="/assets/laundry-machine-tools.jpg" alt="Commercial laundry machine with tools and folded clothes" loading="lazy" />
          </figure>
          <div class="commercial-laundry-grid">
            <div>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M6 7l1 13h10l1-13M10 11v5M14 11v5" />
              </svg>
              <strong>Bulk Washing</strong>
              <span>Uniforms, towels, linens, curtains, and daily business laundry.</span>
            </div>
            <div>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 2v4M16 2v4M4 9h16M6 4h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M8 14h4M8 17h8" />
              </svg>
              <strong>Scheduled Pickup</strong>
              <span>Daily, weekly, or custom pickup and delivery plans.</span>
            </div>
            <div>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4ZM9 12l2 2 4-5" />
              </svg>
              <strong>Quality Tracking</strong>
              <span>Clear handling, neat packaging, and reliable turnaround.</span>
            </div>
          </div>
        </div>
        <button type="button" class="commercial-laundry-cta">Enquire on WhatsApp</button>
      </div>
    `;

    const services = document.getElementById("services");
    if (services) {
      services.insertAdjacentElement("afterend", section);
    } else {
      document.querySelector("main")?.appendChild(section);
    }

    section.querySelector("button")?.addEventListener("click", () => {
      window.open(
        "https://wa.me/919766792371?text=Hi!%20I'd%20like%20to%20enquire%20about%20commercial%20laundry%20services.",
        "_blank",
        "noopener,noreferrer"
      );
    });
  }

  function addHeaderTab() {
    document.querySelectorAll("header button").forEach((button) => {
      const label = (button.textContent || "").replace(/\s+/g, " ").trim();
      if (label !== "Services") return;

      const next = button.nextElementSibling;
      if (next && next.textContent && next.textContent.includes("Commercial Laundry")) return;

      const tab = button.cloneNode(false);
      tab.type = "button";
      tab.textContent = "Commercial Laundry";
      tab.setAttribute("data-commercial-laundry-tab", "true");
      tab.addEventListener("click", scrollToCommercial);
      button.insertAdjacentElement("afterend", tab);
    });
  }

  function addFooterLink() {
    document.querySelectorAll("footer button").forEach((button) => {
      const label = (button.textContent || "").replace(/\s+/g, " ").trim();
      if (label !== "Services") return;

      const item = button.closest("li");
      if (!item || item.parentElement?.querySelector("[data-commercial-laundry-footer]")) return;

      const clone = item.cloneNode(true);
      const cloneButton = clone.querySelector("button");
      if (!cloneButton) return;

      cloneButton.textContent = "Commercial Laundry";
      cloneButton.setAttribute("data-commercial-laundry-footer", "true");
      cloneButton.addEventListener("click", scrollToCommercial);
      item.insertAdjacentElement("afterend", clone);
    });
  }

  function connectCommercialLaundry() {
    createSection();
    addHeaderTab();
    addFooterLink();
  }

  window.addEventListener("load", () => {
    connectCommercialLaundry();
    setTimeout(connectCommercialLaundry, 500);
    setTimeout(connectCommercialLaundry, 1500);
  });

  new MutationObserver(connectCommercialLaundry).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
