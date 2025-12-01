import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.MAILER_PORT || 4000;

const defaultOrigins = [
  "http://localhost:5173",
  "http://localhost:8080",
  "http://localhost:8081",
  "http://localhost:8082",
  "http://localhost:8083",
  "http://localhost:8084",
];

const allowedOrigins = (process.env.ALLOWED_ORIGINS || defaultOrigins.join(","))
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const allowAllOrigins = allowedOrigins.includes("*");

app.use(
  cors({
    origin: allowAllOrigins
      ? true
      : (origin, callback) => {
          if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
          } else {
            callback(new Error(`CORS: Origin ${origin} is not allowed.`));
          }
        },
  }),
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

const handleContact = async (req, res) => {
  const { name, email, message, language } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error("Missing SMTP credentials in environment variables.");
    return res.status(500).json({ error: "Mailer is not configured" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.verify();

    await transporter.sendMail({
      from: `"${name}" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_TO || process.env.SMTP_USER,
      replyTo: email,
      subject: `Новое сообщение с портфолио (${language || "ru"})`,
      text: [
        `Имя: ${name}`,
        `Email: ${email}`,
        `Язык формы: ${language || "не указан"}`,
        "",
        "Сообщение:",
        message,
      ].join("\n"),
      html: `
        <h2>Новое сообщение с портфолио</h2>
        <p><strong>Имя:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Язык формы:</strong> ${language || "не указан"}</p>
        <p><strong>Сообщение:</strong></p>
        <p>${message.replace(/\n/g, "<br/>")}</p>
      `,
    });

    res.json({ success: true });
  } catch (error) {
    console.error("Failed to send contact email:", error);
    res.status(500).json({ error: "Failed to send message" });
  }
};

app.post("/api/contact", handleContact);
app.post("/api/message", handleContact);

app.listen(PORT, () => {
  console.log(`Mailer server listening on http://localhost:${PORT}`);
});

