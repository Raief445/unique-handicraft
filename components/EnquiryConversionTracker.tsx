"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

export default function EnquiryConversionTracker({
  enquiryNumber,
  market = "domestic",
}: {
  enquiryNumber?: string;
  market?: "domestic" | "international" | string;
}) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Validate market classification strictly to domestic or international
    const normalizedMarket =
      market && String(market).toLowerCase() === "international"
        ? "international"
        : "domestic";

    // Deduplication check: prevent multiple triggers on browser reloads or re-navigation
    const storageKey = enquiryNumber
      ? `enquiry_tracked_${enquiryNumber}`
      : `enquiry_tracked_generic_${Date.now()}`;

    try {
      if (sessionStorage.getItem(storageKey)) {
        return; // Already tracked for this enquiry
      }
      sessionStorage.setItem(storageKey, "1");
    } catch {
      // Graceful fallback if sessionStorage is restricted
    }

    // 1. Fire Google Analytics 4 recommended lead generation key event
    // Strictly NO personal identifiable information (PII) is passed
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        event_category: "Enquiry",
        event_label: "Handcrafted Furniture Enquiry",
        lead_type: "b2b_custom_enquiry",
        enquiry_market: normalizedMarket,
      });
    }

    // 2. Push to Google Tag Manager dataLayer for key event triggers
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "enquiry_submitted",
      event_category: "Enquiry",
      lead_type: "b2b_custom_enquiry",
      enquiry_market: normalizedMarket,
    });
  }, [enquiryNumber, market]);

  return null;
}
