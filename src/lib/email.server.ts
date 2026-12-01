// import nodemailer from "nodemailer";
// import SMTPTransport from "nodemailer/lib/smtp-transport";

// const options: SMTPTransport.Options = {
//   host: process.env.SMTP_HOST,
//   port: Number(process.env.SMTP_PORT),
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASS,
//   },
// };
// // Reuse the transporter between email requests
// let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;
// let transporterCredentials: { user: string; password: string } | null = null;

// function getTransporter() {
//   const user = "salesweaverbirdkenya@gmail.com"; //process.env.GOOGLE_APP_EMAIL; //unsafe to hardcode email in code, but for testing purposes, we can use this. In production, we should use environment variables or a secure vault to store sensitive information.
//   // const password = process.env.GOOGLE_APP_PASSWORD?.replace(/\s/g, "");
//   const password = "jlccxjunmszecztu"; //unsafe to hardcode password in code, but for testing purposes, we can use this. In production, we should use environment variables or a secure vault to store sensitive information.

//   if (!user || !password) {
//     throw new Error("GOOGLE_APP_EMAIL and GOOGLE_APP_PASSWORD must be configured.");
//   }

//   if (password.length !== 16) {
//     throw new Error("GOOGLE_APP_PASSWORD must be a 16-character Gmail App Password.");
//   }

//   if (
//     !transporter ||
//     transporterCredentials?.user !== user ||
//     transporterCredentials?.password !== password
//   ) {
//     transporter = nodemailer.createTransport({
//       host: "smtp.gmail.com",
//       port: 587,
//       secure: false,
//       requireTLS: true,
//       auth: {
//         user,
//         pass: password,
//       },
//     });

//     transporterCredentials = { user, password };
//   }

//   return { transporter, user };
// }

// type EmailMessage = {
//   to: string;
//   cc?: string | string[];
//   bcc?: string | string[];
//   subject: string;
//   html?: string;
//   text?: string;
//   replyTo?:
//     | string
//     | {
//         name?: string;
//         address: string;
//       };
// };

// export async function sendEmail(message: EmailMessage) {
//   const { transporter: mailer, user } = getTransporter();

//   return mailer.sendMail({
//     ...message,
//     from: `"Weaverbird Garments" <${user}>`,
//   });
// }

import nodemailer from "nodemailer";

// Reuse the transporter between email requests
let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

let transporterCredentials: {
  user: string;
  password: string;
} | null = null;

function getTransporter() {
  const user = "salesweaverbirdkenya@gmail.com";
  const password = "jlccxjunmszecztu";
  const host = "smtp.gmail.com";
  const port = Number(587);

  if (!user || !password) {
    throw new Error("SMTP_USER and SMTP_PASS must be configured.");
  }

  if (password.length !== 16) {
    throw new Error("SMTP_PASS must be a 16-character Gmail App Password.");
  }

  if (![465, 587].includes(port)) {
    throw new Error("SMTP_PORT must be 465 or 587.");
  }

  if (
    !transporter ||
    transporterCredentials?.user !== user ||
    transporterCredentials?.password !== password
  ) {
    const options = {
      host,
      port,
      secure: port === 465,
      requireTLS: port === 587,
      auth: {
        user,
        pass: password,
      },
    };

    transporter = nodemailer.createTransport(options);

    transporterCredentials = { user, password };
  }

  return { transporter, user };
}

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

export async function sendEmail(message: EmailMessage) {
  const { transporter: mailer, user } = getTransporter();

  return mailer.sendMail({
    ...message,
    from: `"Weaverbird Garments" <${user}>`,
  });
}
