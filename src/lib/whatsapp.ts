import { siteConfig } from "@/config/site";

export function createWhatsAppUrl(message?: string) {
  if (!message) return siteConfig.whatsappUrl;
  return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function serviceInquiryMessage(serviceName: string) {
  return `Hello Salon Vindy, I would like to know more about your ${serviceName} service.`;
}
