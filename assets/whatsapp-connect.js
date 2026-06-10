(function () {
  const phoneNumber = "919766792371";
  const defaultMessage = "Hi! I'd like to enquire about Dhoyoo Laundry Service.";
  const boundButtons = new WeakSet();
  let delegatedClickBound = false;
  let contactFormBound = false;

  function openWhatsApp(message) {
    const text = encodeURIComponent(message || defaultMessage);
    const waUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    const popup = window.open(waUrl, "_blank", "noopener,noreferrer");

    // Some in-app browsers block popups. Fallback to same-tab navigation.
    if (!popup) {
      window.location.href = waUrl;
    }
  }

  function textOf(element) {
    return (element.textContent || "").replace(/\s+/g, " ").trim();
  }

  function connectButtons() {
    document.querySelectorAll("button").forEach((button) => {
      if (boundButtons.has(button)) return;

      const label = textOf(button);
      const normalized = label.toLowerCase();
      let handled = false;

      if (
        normalized.includes("schedule a pickup") ||
        normalized.includes("book pickup") ||
        normalized.includes("book now")
      ) {
        button.addEventListener("click", () => {
          openWhatsApp("Hi! I'd like to schedule a pickup with Dhoyoo Laundry Service.");
        });
        handled = true;
      }

      if (normalized.includes("view services")) {
        button.addEventListener("click", () => {
          document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
        });
        handled = true;
      }

      if (
        normalized.includes("whatsapp") ||
        normalized.includes("enquire") ||
        normalized.includes("get in touch")
      ) {
        button.addEventListener("click", () => {
          openWhatsApp(defaultMessage);
        });
        handled = true;
      }

      if (handled) {
        boundButtons.add(button);
      }
    });
  }

  function connectDelegatedClicks() {
    if (delegatedClickBound) return;
    delegatedClickBound = true;

    document.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const button = target.closest("button");
      if (!button) return;
      if (boundButtons.has(button)) return;

      const label = textOf(button).toLowerCase();
      if (
        label.includes("whatsapp") ||
        label.includes("schedule a pickup") ||
        label.includes("book pickup") ||
        label.includes("get in touch")
      ) {
        openWhatsApp("Hi! I'd like to schedule a pickup with Dhoyoo Laundry Service.");
      }
    });
  }

  function connectContactForm() {
    if (contactFormBound) return;

    const form = document.querySelector("#contact form");
    if (!form) return;
    contactFormBound = true;

    form.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();

        const name = document.getElementById("name")?.value.trim();
        const phone = document.getElementById("phone")?.value.trim();
        const message = document.getElementById("message")?.value.trim();
        const details = [
          "Hi! I have an enquiry for Dhoyoo Laundry Service.",
          name ? `Name: ${name}` : "",
          phone ? `Phone: ${phone}` : "",
          message ? `Message: ${message}` : "",
        ].filter(Boolean);

        openWhatsApp(details.join("\n"));
      },
      true
    );
  }

  function connectWhatsApp() {
    connectButtons();
    connectDelegatedClicks();
    connectContactForm();
  }

  window.addEventListener("load", () => {
    connectWhatsApp();
    setTimeout(connectWhatsApp, 500);
    setTimeout(connectWhatsApp, 1500);
  });

  new MutationObserver(connectWhatsApp).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
