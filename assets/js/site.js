document.addEventListener("click", function (event) {
  const target = event.target.closest("[data-track]");
  if (!target || !window.trackBlumenFeeEvent) return;

  const payload = parsePayload(target.dataset.payload);
  window.trackBlumenFeeEvent(target.dataset.track, payload);
});

document.addEventListener("submit", function (event) {
  const form = event.target;
  if (!form.matches("[data-lead-form], [data-track]")) return;

  event.preventDefault();

  if (!form.checkValidity()) {
    event.preventDefault();
    form.reportValidity();
    return;
  }

  if (form.dataset.track && window.trackBlumenFeeEvent) {
    window.trackBlumenFeeEvent(form.dataset.track, parsePayload(form.dataset.payload));
  }

  if (form.dataset.leadForm && window.trackBlumenFeeEvent) {
    window.trackBlumenFeeEvent("generate_lead", {
      form_id: form.id,
      lead_type: form.dataset.leadForm
    });
  }
});

function parsePayload(payload) {
  if (!payload) return {};

  try {
    return JSON.parse(payload);
  } catch (error) {
    return {};
  }
}
