import { createServerFn } from "@tanstack/react-start";
import { isValidEmail } from "./email-validation";
import { sendEmail } from "./email.server";
import { QuoteRequestEmailTemplate, type QuoteEmailData, type GarmentItem } from "./template";

const BUSINESS_EMAIL = "quotes@weaverbirdkenya.com";
const MIN_FORM_COMPLETION_MS = 3_000;

type QuoteSubmission = QuoteEmailData & {
  website: string;
  startedAt: number;
};

export const sendQuoteRequest = createServerFn({
  method: "POST",
})
  .validator((data: QuoteSubmission) => {
    if (
      !data.reference?.trim() ||
      !data.orgName?.trim() ||
      !data.contact?.trim() ||
      !data.phone?.trim() ||
      !data.email?.trim() ||
      !data.town?.trim()
    ) {
      throw new Error("Please complete all required fields.");
    }

    if (typeof data.website !== "string" || data.website.trim()) {
      throw new Error("Unable to submit this request. Please try again.");
    }

    const now = Date.now();
    if (
      !Number.isSafeInteger(data.startedAt) ||
      data.startedAt > now ||
      now - data.startedAt < MIN_FORM_COMPLETION_MS
    ) {
      throw new Error("Please take a moment to review your request before submitting.");
    }

    const email = data.email.trim();
    if (!isValidEmail(email)) {
      throw new Error("Please provide a valid email address.");
    }

    const phone = data.phone.trim();
    if (!/^0\d{9}$/.test(phone)) {
      throw new Error("Please provide a 10-digit phone number starting with 0, without the +254 prefix.");
    }

    if (!Array.isArray(data.garments) || data.garments.length === 0) {
      throw new Error("Please add at least one garment.");
    }

    for (const garment of data.garments as GarmentItem[]) {
      if (
        !garment.type?.trim() ||
        !Number.isInteger(garment.quantity) ||
        garment.quantity < 1 ||
        (garment.color !== undefined &&
          (typeof garment.color !== "string" || garment.color.length > 80))
      ) {
        throw new Error("Please check your garment details and quantities.");
      }
    }

    if (!Array.isArray(data.branding)) {
      throw new Error("Invalid branding information.");
    }

    return { ...data, email, phone };
  })
  .handler(async ({ data }) => {
    try {
      const html = QuoteRequestEmailTemplate(data);

      const result = await sendEmail({
        to: BUSINESS_EMAIL,
        cc: ["sales@weaverbirdkenya.com"],
        replyTo: {
          name: data.contact,
          address: data.email,
        },
        subject: `New Quote Request | ${data.reference} | ${data.orgName}`,
        html,
      });

      console.log("Quote email sent:", result.messageId);

      return {
        success: true,
        reference: data.reference,
      };
    } catch (error) {
      console.error("Quote email failed:", error);
      const e = error as Error;
      throw new Error("We could not submit your quote request. Please try again.", {
        cause: e.message,
      });
    }
  });
