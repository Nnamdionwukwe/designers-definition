// Fires the Google Ads "Purchase" conversion on WhatsApp/Call click
export function trackWhatsAppConversion() {
  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: "AW-18651251179/ATekCOCW9NIdEOuDzr1F",
      value: 5000,
      currency: "NGN",
      transaction_id: `wa_${Date.now()}`,
    });
  }
}

export function trackCallConversion() {
  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: "AW-18651251179/ATekCOCW9NIdEOuDzr1F",
      value: 5000,
      currency: "NGN",
      transaction_id: `call_${Date.now()}`,
    });
  }
}
