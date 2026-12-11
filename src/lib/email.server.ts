import "dotenv/config";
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
const User = process.env.SMTP_USER;
const Pass = process.env.SMTP_PASSWORD;
const Port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 465;
const Host = process.env.SMTP_HOST || "mail.weaverbirdkenya.com";
const transporter = nodemailer.createTransport({
  host: Host,
  port: Port,
  secure: true, // true for port 465
  // Connection pooling
  pool: true,
  maxConnections: 2,
  maxMessages: 50,

  // Connection timeouts
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 30000,
  auth: {
    user: User,
    pass: Pass,
  },
});

export async function sendEmail(message: EmailMessage) {
  return transporter.sendMail({
    ...message,
    from: `"Weaverbird Garments" <${User}>`,
  });
}
