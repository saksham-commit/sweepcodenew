import { COMPANY } from "../content/site";

/* wa.me opens WhatsApp (app or web) with the first message already typed. */
export const WHATSAPP_URL = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
  COMPANY.whatsappMessage,
)}`;
