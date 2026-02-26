import { sendMail as sendMailBase } from "../config/mailer";

// Email de contacto que se muestra en los mensajes
const contactEmail = process.env.EMAIL_SENDER ?? "contacto@unexo.demo";

/* ============================================
   TYPES
============================================ */

type BasePayload = {
  email: string;
};

type ResetPasswordMail = BasePayload & {
  type: "reset-password";
  resetLink: string;
};

type VerifyMail = BasePayload & {
  type: "verify";
  verifyLink: string;
};

type DeleteUserAccountMail = BasePayload & {
  type: "delete-user-account";
};

type DeleteAdminAccountMail = BasePayload & {
  type: "delete-admin-account";
};

type CreateContractMail = BasePayload & {
  type: "create-contract";
  startDate: Date;
  endDate: Date;
};

type ExtendContractMail = BasePayload & {
  type: "extend-contract";
  endDate: Date;
};

type ExpiredSoonContractMail = BasePayload & {
  type: "expired-soon-contract";
  endDate: Date;
};

type ExpiredContractMail = BasePayload & {
  type: "expired-contract";
};

type CanceledContractMail = BasePayload & {
  type: "canceled-contract";
};

type CustomMail = BasePayload & {
  type: "custom";
  customSubject: string;
  customHtml: string;
};

type MailPayload =
  | ResetPasswordMail
  | VerifyMail
  | DeleteUserAccountMail
  | DeleteAdminAccountMail
  | CreateContractMail
  | ExtendContractMail
  | ExpiredContractMail
  | ExpiredSoonContractMail
  | CanceledContractMail
  | CustomMail;

/* ============================================
   HELPERS
============================================ */

const formatDate = (date: Date): string =>
  date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

const layout = (content: string): string => `
<div style="font-family: Arial, sans-serif; background-color: #f4f4f5; padding: 20px;">
  <table width="100%">
    <tr>
      <td align="center">
        <table width="600" style="background-color: #ffffff; box-shadow: 0 0 10px #000000;">
          <tr>
            <td style="padding: 30px;">
              ${content}
            </td>
          </tr>
          <tr>
            <td style="background-color: #2563eb; text-align: center; padding: 10px;">
              <img
                src="https://res.cloudinary.com/dgtcs3twg/image/upload/v1772054596/4_suuqzk.png"
                width="100"
                alt="Unexo"
              />
              <p style="font-size: 12px; color: #f4f4f5;">
                © 2026 Unexo by Protolab. Todos los derechos reservados.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</div>`;

/* ============================================
   SERVICE
============================================ */

export async function sendMail(payload: MailPayload): Promise<void> {
  let subject: string;
  let html: string;

  switch (payload.type) {
    case "reset-password":
      subject = "Restablecé tu contraseña - Unexo";
      html = layout(`
        <p style="font-size: 32px; font-weight: bold;">Hola,</p>
        <p style="font-size: 16px;">
          Recibimos una solicitud para restablecer la contraseña de tu cuenta en
          <strong>Unexo</strong>.
        </p>
        <p style="font-size: 16px;">
          Para continuar, hacé clic en el siguiente botón:
        </p>
        <p style="text-align: center;">
          <a
            href="${payload.resetLink}"
            style="display: inline-block; padding: 12px 24px; margin: 16px 0;
                   background-color: #2563eb; color: #ffffff; text-decoration: none;"
          >
            Restablecer contraseña
          </a>
        </p>
        <p style="font-size: 14px;">
          Este enlace estará disponible durante <strong>1 hora</strong>.
          Si no realizaste esta solicitud, podés ignorar este mensaje.
        </p>
      `);
      break;

    case "verify":
      subject = "Confirmá tu correo electrónico - Unexo";
      html = layout(`
        <p style="font-size: 32px; text-align: center;">
          ¡Bienvenido a <strong>Unexo</strong>!
        </p>
        <p style="font-size: 16px; text-align: center;">
          Para comenzar a usar la plataforma, necesitás confirmar tu dirección
          de correo electrónico.
        </p>
        <p style="text-align: center;">
          <a
            href="${payload.verifyLink}"
            style="display: inline-block; padding: 12px 24px; margin: 16px 0;
                   background-color: #2563eb; color: #ffffff; text-decoration: none;"
          >
            Verificar correo
          </a>
        </p>
        <p style="font-size: 14px; text-align: center;">
          Si no creaste esta cuenta, podés ignorar este mensaje.
        </p>
      `);
      break;

    case "delete-user-account":
      subject = "Tu cuenta ha sido eliminada - Unexo";
      html = layout(`
        <p style="font-size: 32px; font-weight: bold;">Hola,</p>
        <p style="font-size: 16px;">
          Tu cuenta en <strong>Unexo</strong> ha sido eliminada correctamente.
        </p>
        <p style="font-size: 16px;">
          Si en el futuro decidís volver, este correo podrá utilizarse nuevamente
          para registrarte.
        </p>
      `);
      break;

    case "delete-admin-account":
      subject = "Tu cuenta ha sido eliminada - Unexo";
      html = layout(`
        <p style="font-size: 32px; font-weight: bold;">Hola,</p>
        <p style="font-size: 16px;">
          Tu cuenta en <strong>Unexo</strong> ha sido eliminada por un administrador.
        </p>
        <p style="font-size: 16px;">
          Esto puede deberse a:
        </p>
        <ul style="font-size: 16px;">
          <li>Acumulación de 3 sanciones por incumplimiento de normas.</li>
          <li>Decisión administrativa basada en un motivo válido.</li>
        </ul>
        <p style="font-size: 16px;">
          Ante cualquier duda, podés comunicarte con nuestro equipo:
        </p>
        <p style="font-size: 16px;">
          Email: <a href="mailto:${contactEmail}">${contactEmail}</a>
        </p>
      `);
      break;

    case "create-contract":
      subject = "Tu espacio publicitario ya está activo - Unexo";
      html = layout(`
        <p style="font-size: 32px; font-weight: bold;">Hola,</p>
        <p style="font-size: 16px;">
          Tu anuncio estará activo desde el
          <strong>${formatDate(payload.startDate)}</strong>
          hasta el
          <strong>${formatDate(payload.endDate)}</strong>.
        </p>
        <p style="font-size: 16px;">Gracias por confiar en Unexo.</p>
      `);
      break;

    case "extend-contract":
      subject = "Tu espacio publicitario ya está activo - Unexo";
      html = layout(`
        <p style="font-size: 32px; font-weight: bold;">Hola,</p>
        <p style="font-size: 16px;">
          Se renovó la suscripción de tu espacio publicitario hasta el
          <strong>${formatDate(payload.endDate)}</strong>.
        </p>
        <p style="font-size: 16px;">Gracias por confiar en Unexo.</p>
      `);
      break;

    case "expired-contract":
      subject = "Tu contrato publicitario ha finalizado - Unexo";
      html = layout(`
        <p style="font-size: 32px; font-weight: bold;">Hola,</p>
        <p style="font-size: 16px;">
          Te informamos que tu contrato publicitario en <strong>Unexo</strong>
          ha finalizado.
        </p>
        <p style="font-size: 16px;">
          Si deseás renovarlo, podés ponerte en contacto con nosotros.
        </p>
        <p style="font-size: 16px;">
        Email: <a href="mailto:${contactEmail}">${contactEmail}</a>
        </p>
      `);
      break;

    case "expired-soon-contract":
      subject = "Tu contrato publicitario está por finalizar - Unexo";
      html = layout(`
    <p style="font-size: 32px; font-weight: bold;">Hola,</p>
    <p style="font-size: 16px;">
      Te avisamos que tu contrato publicitario en <strong>Unexo</strong> está próximo a finalizar 
      el <strong>${formatDate(payload.endDate)}</strong>.
    </p>
    <p style="font-size: 16px;">
      Si querés renovarlo, podés contactarnos a través de los siguientes medios:
    </p>
    <p style="font-size: 16px;">
      Email: <a href="mailto:${contactEmail}">${contactEmail}</a>
    </p>
  `);
      break;

    case "canceled-contract":
      subject = "Tu contrato publicitario fue cancelado - Unexo";
      html = layout(`
    <p style="font-size: 32px; font-weight: bold;">Hola,</p>
    <p style="font-size: 16px;">
      Tu contrato publicitario en <strong>Unexo</strong> ha sido cancelado.
    </p>
    <p style="font-size: 16px;">
      Ante cualquier duda, podés comunicarte con nuestro equipo:
    </p>
    <p style="font-size: 16px;">
      Email: <a href="mailto:${contactEmail}">${contactEmail}</a>
    </p>
  `);
      break;

    case "custom":
      subject = payload.customSubject;
      html = payload.customHtml;
      break;
  }

  await sendMailBase({
    to: payload.email,
    subject,
    html,
  });
}
