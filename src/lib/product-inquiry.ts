import { WHATSAPP_NUMBER } from "@/lib/contact";

function getInquiryMessage(productName: string) {
  return `Hello Weaverbird team,\n\nI’d like to enquire about the ${productName} sample shown on your website. Could you please share details about customisation options, available fabrics and colours, sizing, pricing, and estimated lead time?\n\nThank you.`;
}

export function getProductInquiryHref(productName: string, imageUrl?: string) {
  const imageLink = imageUrl ? `\n\nProduct sample image: ${imageUrl}` : "";
  const message = `${getInquiryMessage(productName)}${imageLink}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
