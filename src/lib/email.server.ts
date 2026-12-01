import nodemailer from "nodemailer";

type EmailMessage = {
  to: string;
  cc?: string | string[];
  bcc?: string | string[];
  subject: string;
  html?: string;
  text?: string;
  replyTo?:
    | string
    | {
        name?: string;
        address: string;
      };
};

const transporter = nodemailer.createTransport({
  host: "mail.weaverbirdkenya.com",
  port: 465,
  secure: true, // true for port 465
  auth: {
    user: "mugendi@weaverbirdkenya.com",
    pass:  "Donvine@2026!",
  },
});

export async function sendEmail(message: EmailMessage) {
  return transporter.sendMail({
    ...message,
    from: `"Weaverbird Garments" <mugendi@weaverbirdkenya.com>`,
  });
}
