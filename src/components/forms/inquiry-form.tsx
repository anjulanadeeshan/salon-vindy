"use client";

import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function InquiryForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const inquiry = [
      `Hello Salon Vindy, my name is ${name}.`,
      service ? `I would like to ask about ${service}.` : "I have a general enquiry.",
      message ? `My message: ${message}` : "",
      phone ? `My phone number is ${phone}.` : "",
    ].filter(Boolean).join(" ");

    window.open(createWhatsAppUrl(inquiry), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="inquiry-field">
        <label htmlFor="inquiry-name">Your name</label>
        <input id="inquiry-name" name="name" type="text" autoComplete="name" placeholder="Enter your name" required />
      </div>

      <div className="inquiry-field">
        <label htmlFor="inquiry-phone">Phone number</label>
        <input id="inquiry-phone" name="phone" type="tel" autoComplete="tel" placeholder="Enter your phone number" />
      </div>

      <div className="inquiry-field inquiry-field-wide">
        <label htmlFor="inquiry-service">Service</label>
        <select id="inquiry-service" name="service" defaultValue="">
          <option value="">General enquiry</option>
          {services.map((service) => <option key={service.name} value={service.name}>{service.name}</option>)}
        </select>
      </div>

      <div className="inquiry-field inquiry-field-wide">
        <label htmlFor="inquiry-message">How can we help?</label>
        <textarea id="inquiry-message" name="message" rows={5} placeholder="Write your question here" required />
      </div>

      <div className="inquiry-form-footer">
        <p>Your enquiry will open in WhatsApp. No online booking or payment is required.</p>
        <button type="submit">Send enquiry <ArrowUpRight aria-hidden="true" /></button>
      </div>
    </form>
  );
}
