import fetch from "node-fetch";

interface MailOptions {
  to: string;
  subject: string;
  html: string;
  name?: string;
}

/**
 * Envía un email usando la API REST de Brevo.
 */
export async function sendMail(options: MailOptions) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.EMAIL_SENDER ?? "contacto@unexo.demo";
  const senderName = process.env.EMAIL_SENDER_NAME ?? "Unexo";

  if (!apiKey) throw new Error("BREVO_API_KEY no está definida en las variables de entorno");

  const body = {
    sender: { email: senderEmail, name: senderName },
    to: [
      {
        email: options.to,
        name: options.name?.trim() || "Unexo", // nombre obligatorio
      },
    ],
    subject: options.subject,
    htmlContent: options.html,
  };

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      accept: "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify(body),
  });

  const text = await response.text();

  if (!response.ok) {
    throw new Error(`Error al enviar correo: ${response.status} ${text}`);
  }

  return JSON.parse(text);
}
