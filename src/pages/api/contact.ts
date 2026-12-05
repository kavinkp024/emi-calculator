import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";

type Data = {
  ok: boolean;
  message?: string;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, message: "Method not allowed" });
  }

  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, message: "Missing fields" });
  }

  // If SMTP env vars are set, send an email. Otherwise log and return success.
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const toEmail = process.env.CONTACT_TO_EMAIL || "support@innoview.io";

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: `${name} <${email}>`,
        to: toEmail,
        subject: `Contact form: ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      });

      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error("Mail error:", err);
      return res.status(500).json({ ok: false, message: "Failed to send email" });
    }
  }

  // No SMTP configured — log the message so the deploy logs contain it, and return OK.
  console.log("Contact form submission (SMTP not configured):", { name, email, message });
  return res.status(200).json({ ok: true });
}
