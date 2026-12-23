(function () {
  const toggle = document.querySelector(".menu-toggle");
  const panel = document.getElementById("site-menu");
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      const open = panel.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  const qs = new URLSearchParams(location.search);
  const interest = qs.get("interest") || document.body.dataset.interest || "general";
  const titles = {
    buy: "Let’s find your place.",
    sell: "Let’s plan your next move.",
    management: "Tell us about your property.",
    recruiting: "Let’s talk about joining.",
    homevalue: "Request your home value.",
    land: "Let’s talk about land.",
    relocation: "Let’s plan your move."
  };
  const subjects = {
    buy: "New Buying Inquiry — Anchor Point Realty",
    sell: "New Selling Inquiry — Anchor Point Realty",
    management: "New Property Management Inquiry — Anchor Point Realty",
    recruiting: "New Join Inquiry — Anchor Point Realty",
    homevalue: "New Home Value Request — Anchor Point Realty",
    land: "New Land Inquiry — Anchor Point Realty",
    relocation: "New Relocation Inquiry — Anchor Point Realty",
    application: "New Rental Application Request — Anchor Point Realty",
    general: "New Contact Inquiry — Anchor Point Realty"
  };
  const fieldLabels = {
    name: "Name",
    email: "email",
    phone: "Phone",
    message: "Message",
    address: "Property address",
    details: "Property details",
    interest: "Interest",
    page: "page"
  };
  const reserved = {
    _subject: true,
    _template: true,
    _captcha: true,
    _honey: true,
    _next: true
  };
  const titleEl = document.getElementById("contact-title");
  if (titleEl) titleEl.textContent = titles[interest] || "Tell us what’s next.";

  const ENDPOINT = "https://formsubmit.co/ajax/admin@anchorpointrealty.homes";
  const SUCCESS_MESSAGE = "Thanks — your message has been sent to Anchor Point Realty. We'll reach out shortly, or call us at (251) 532-5845.";
  const ERROR_MESSAGE = "We could not send your message. Please call (251) 532-5845 or email admin@anchorpointrealty.homes.";

  function fieldValue(form, name) {
    const field = form.elements.namedItem(name);
    return field && "value" in field ? String(field.value || "") : "";
  }

  function setField(form, name, value) {
    const field = form.elements.namedItem(name);
    if (field && "value" in field) field.value = value;
  }

  function subjectFor(form) {
    return form.dataset.subjectMode === "interest"
      ? (subjects[interest] || subjects.general)
      : (form.dataset.subject || subjects[interest] || subjects.general);
  }

  function payloadFrom(form) {
    const data = {};
    const formData = new FormData(form);
    formData.forEach(function (value, key) {
      if (reserved[key]) return;
      data[fieldLabels[key] || key] = String(value);
    });
    data.page = location.pathname + location.search;
    data.email = fieldValue(form, "email");
    data._template = "table";
    data._captcha = "false";
    data._honey = fieldValue(form, "_honey");
    data._subject = subjectFor(form);
    if (form.elements.namedItem("interest")) {
      data.Interest = fieldValue(form, "interest") || interest;
    }
    return data;
  }

  function showStatus(status, message, kind) {
    if (!status) return;
    status.textContent = message;
    status.classList.remove("is-success", "is-error");
    if (kind) status.classList.add(kind);
  }

  document.querySelectorAll(".lead-form").forEach(function (form) {
    const status = form.querySelector(".form-status");
    const button = form.querySelector("button[type='submit']");
    const defaultLabel = (button && button.textContent) || form.dataset.submitLabel || "Send my inquiry ↗";
    if (form.dataset.submitLabel == null && button) form.dataset.submitLabel = defaultLabel;

    setField(form, "page", location.pathname + location.search);
    if (form.elements.namedItem("interest") && !fieldValue(form, "interest")) {
      setField(form, "interest", interest);
    }
    if (form.elements.namedItem("_subject")) {
      const subject = subjectFor(form);
      setField(form, "_subject", subject);
      form.dataset.subject = subject;
    }

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (form.dataset.submitting === "1") return;

      const honey = fieldValue(form, "_honey");
      if (honey) return;

      const payload = payloadFrom(form);
      form.dataset.submitting = "1";
      if (button) {
        button.disabled = true;
        button.textContent = "Sending...";
      }
      showStatus(status, "Sending your message…", "");

      try {
        const response = await fetch(ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });
        let result = {};
        try {
          result = await response.json();
        } catch (parseError) {
          result = {};
        }
        const succeeded = response.ok && (result.success === true || result.success === "true");
        if (!succeeded) throw new Error(result.message || "submit failed");
        form.reset();
        setField(form, "page", location.pathname + location.search);
        if (form.elements.namedItem("interest")) setField(form, "interest", interest);
        if (form.elements.namedItem("_subject")) setField(form, "_subject", form.dataset.subject || subjects.general);
        if (form.elements.namedItem("_template")) setField(form, "_template", "table");
        if (form.elements.namedItem("_captcha")) setField(form, "_captcha", "false");
        if (form.elements.namedItem("_honey")) setField(form, "_honey", "");
        showStatus(status, SUCCESS_MESSAGE, "is-success");
      } catch (error) {
        showStatus(status, ERROR_MESSAGE, "is-error");
      } finally {
        form.dataset.submitting = "0";
        if (button) {
          button.disabled = false;
          button.textContent = form.dataset.submitLabel || defaultLabel;
        }
      }
    });
  });
})();
