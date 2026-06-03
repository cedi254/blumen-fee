window.dataLayer = window.dataLayer || [];

function trackBlumenFeeEvent(eventName, payload) {
  const event = {
    event: eventName,
    ecommerce: payload && payload.ecommerce ? payload.ecommerce : undefined,
    lead_type: payload && payload.lead_type,
    promotion_id: payload && payload.promotion_id,
    promotion_name: payload && payload.promotion_name,
    form_id: payload && payload.form_id,
    page_location: window.location.href,
    page_title: document.title
  };

  window.dataLayer.push(event);

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload || {});
  }
}

window.trackBlumenFeeEvent = trackBlumenFeeEvent;
