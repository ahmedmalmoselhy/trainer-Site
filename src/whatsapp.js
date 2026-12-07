import { trainer } from "./data.js";

export function waLink(message = "") {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${trainer.whatsapp}${text}`;
}
