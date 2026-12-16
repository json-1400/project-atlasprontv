import { Resend } from "resend";
import { getServerEnv } from "./env";
import {
  OrderConfirmationEmail,
  buildOrderConfirmationSubject,
  type OrderConfirmationEmailProps,
} from "@/emails/OrderConfirmationEmail";
import {
  AdminNewOrderAlertEmail,
  type AdminNewOrderAlertProps,
} from "@/emails/AdminNewOrderAlertEmail";
import { ActivationEmail, type ActivationEmailProps } from "@/emails/ActivationEmail";
import {
  TicketConfirmationEmail,
  type TicketConfirmationEmailProps,
} from "@/emails/TicketConfirmationEmail";
import {
  AdminNewChatAlertEmail,
  type AdminNewChatAlertProps,
} from "@/emails/AdminNewChatAlertEmail";
import {
  ChatAdminReplyEmail,
  type ChatAdminReplyEmailProps,
} from "@/emails/ChatAdminReplyEmail";
import {
  TicketAdminReplyEmail,
  type TicketAdminReplyEmailProps,
} from "@/emails/TicketAdminReplyEmail";
import { PaymentLinkEmail, type PaymentLinkEmailProps } from "@/emails/PaymentLinkEmail";
import {
  RenewalReminderEmail,
  type RenewalReminderEmailProps,
} from "@/emails/RenewalReminderEmail";

export interface EmailSendResult {
  sent: boolean;
  id?: string;
  error?: string;
}

function getResendClient(): Resend | null {
  const key = getServerEnv().RESEND_API_KEY.trim();
  if (!key || key.startsWith("re_replace_")) {
    return null;
  }
  return new Resend(key);
}

async function dispatchResend(params: {
  to: string;
  subject: string;
  react: React.ReactElement;
}): Promise<EmailSendResult> {
  const resend = getResendClient();
  if (!resend) return { sent: false, error: "RESEND_API_KEY non configurée" };
  try {
    const { data, error } = await resend.emails.send({
      from: getServerEnv().EMAIL_FROM,
      to: params.to,
      subject: params.subject,
      react: params.react,
    });
    if (error) return { sent: false, error: error.message };
    return { sent: true, id: data?.id };
  } catch (err: unknown) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Erreur Resend inconnue",
    };
  }
}

export function sendOrderConfirmationEmail(
  toEmail: string,
  props: OrderConfirmationEmailProps
): Promise<EmailSendResult> {
  return dispatchResend({
    to: toEmail,
    subject: buildOrderConfirmationSubject(props.orderNumber),
    react: OrderConfirmationEmail(props),
  });
}

export function sendAdminNewOrderAlert(
  props: AdminNewOrderAlertProps
): Promise<EmailSendResult> {
  return dispatchResend({
    to: getServerEnv().ADMIN_ALERT_EMAIL,
    subject: `[Nouvelle demande #${props.orderNumber}] ${props.planLabel} (${props.totalPriceEur.toFixed(2)} €)`,
    react: AdminNewOrderAlertEmail(props),
  });
}

export function sendActivationEmail(
  toEmail: string,
  props: ActivationEmailProps
): Promise<EmailSendResult> {
  return dispatchResend({
    to: toEmail,
    subject: `Votre abonnement Atlas Pro #${props.orderNumber} est activé`,
    react: ActivationEmail(props),
  });
}

export function sendTicketConfirmationEmail(
  toEmail: string,
  props: TicketConfirmationEmailProps
): Promise<EmailSendResult> {
  return dispatchResend({
    to: toEmail,
    subject: `Ticket support #${props.ticketNumber} enregistré — Atlas Pro ONTV Net`,
    react: TicketConfirmationEmail(props),
  });
}

export function sendAdminNewChatAlert(
  props: AdminNewChatAlertProps
): Promise<EmailSendResult> {
  return dispatchResend({
    to: getServerEnv().ADMIN_ALERT_EMAIL,
    subject: `[Chat en direct] ${props.visitorName} (${props.visitorEmail})`,
    react: AdminNewChatAlertEmail(props),
  });
}

export function sendChatReplyToCustomerEmail(
  toEmail: string,
  props: ChatAdminReplyEmailProps
): Promise<EmailSendResult> {
  return dispatchResend({
    to: toEmail,
    subject: "Réponse de notre équipe — ATLASPRONTV",
    react: ChatAdminReplyEmail(props),
  });
}

export function sendTicketReplyToCustomerEmail(
  toEmail: string,
  props: TicketAdminReplyEmailProps
): Promise<EmailSendResult> {
  return dispatchResend({
    to: toEmail,
    subject: `Re: [Ticket #${props.ticketNumber}] ${props.subject}`,
    react: TicketAdminReplyEmail(props),
  });
}

export function sendPaymentLinkEmail(
  toEmail: string,
  props: PaymentLinkEmailProps
): Promise<EmailSendResult> {
  return dispatchResend({
    to: toEmail,
    subject: `Lien de paiement sécurisé — Commande #${props.orderNumber}`,
    react: PaymentLinkEmail(props),
  });
}

export function sendRenewalReminderEmail(
  toEmail: string,
  props: RenewalReminderEmailProps
): Promise<EmailSendResult> {
  return dispatchResend({
    to: toEmail,
    subject: `Votre abonnement Atlas Pro #${props.orderNumber} arrive à échéance`,
    react: RenewalReminderEmail(props),
  });
}
