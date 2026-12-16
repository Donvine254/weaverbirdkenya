import type { MouseEvent } from "react";
import { WHATSAPP_NUMBER } from "@/lib/contact";

function getInquiryMessage(productName: string) {
  return `Hello Weaverbird team,\n\nI’d like to enquire about the ${productName} sample shown on your website. Could you please share details about customisation options, available fabrics and colours, sizing, pricing, and estimated lead time?\n\nThank you.`;
}

export function getProductInquiryHref(productName: string, imageUrl?: string) {
  const imageLink = imageUrl ? `\n\nProduct sample image: ${imageUrl}` : "";
  const message = `${getInquiryMessage(productName)}${imageLink}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export async function handleProductInquiry(
  event: MouseEvent<HTMLAnchorElement>,
  productName: string,
  imageUrl?: string,
) {
  if (!imageUrl || !navigator.share || !navigator.canShare) return;

  event.preventDefault();
  const inquiryMessage = getInquiryMessage(productName);
  const whatsappHref = getProductInquiryHref(productName, imageUrl);

  try {
    const response = await fetch(imageUrl);
    if (!response.ok) {
      window.open(whatsappHref, "_blank", "noopener,noreferrer");
      return;
    }

    const image = await response.blob();
    const extension = image.type.split("/")[1]?.split("+")[0] || "jpg";
    const filename = `${productName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")}-sample.${extension}`;
    const file = new File([image], filename, { type: image.type || "image/jpeg" });

    if (!navigator.canShare({ files: [file] })) {
      window.open(whatsappHref, "_blank", "noopener,noreferrer");
      return;
    }

    await navigator.share({
      files: [file],
      title: `${productName} product inquiry`,
      text: inquiryMessage,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") return;
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  }
}
