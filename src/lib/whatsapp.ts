import companyData from "@/data/company.json";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello! I would like to enquire about GreenTulip Gardens.";

// Digits-only number, message encoded once.
export const whatsappUrl = (message: string = DEFAULT_WHATSAPP_MESSAGE) => {
  const number = companyData.company.contact.phone.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};
