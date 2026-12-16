import {
  buildOrderWhatsAppHelpMessage,
  buildPublicWhatsAppUrl,
} from "@/lib/whatsapp";

export interface OrderConfirmationEmailProps {
  orderNumber: number;
  customerName: string;
  planLabel: string;
  devicesCount: number;
  paymentMethodLabel: string;
  totalPriceEur: number;
}

export function buildOrderConfirmationSubject(orderNumber: number): string {
  return `Demande de commande #${orderNumber} enregistrée — Instructions de paiement`;
}

export function OrderConfirmationEmail(props: OrderConfirmationEmailProps) {
  const waHref = buildPublicWhatsAppUrl(
    buildOrderWhatsAppHelpMessage({
      orderNumber: props.orderNumber,
      planLabel: props.planLabel,
      totalPriceEur: props.totalPriceEur,
    })
  );

  return (
    <div
      style={{
        fontFamily: "Arial, Helvetica, sans-serif",
        backgroundColor: "#F6F6F7",
        padding: "24px",
        color: "#0F172A",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "#FFFFFF",
          border: "1px solid #E3E3E3",
          borderRadius: "8px",
          padding: "24px",
        }}
      >
        <p style={{ margin: "0 0 8px 0", fontSize: "12px", color: "#7410DA", fontWeight: 700 }}>
          ATLAS PRO ONTV NET
        </p>
        <h1 style={{ margin: "0 0 12px 0", fontSize: "20px", color: "#0F172A" }}>
          Demande de commande #{props.orderNumber} enregistrée
        </h1>
        <p style={{ margin: "0 0 16px 0", fontSize: "14px", lineHeight: "1.6", color: "#1E293B" }}>
          Bonjour {props.customerName}, nous avons bien enregistré votre demande.{" "}
          <strong>Aucun prélèvement n&apos;a encore été effectué.</strong>
        </p>

        {/* Order Details Table ONLY */}
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginBottom: "20px",
            fontSize: "14px",
          }}
        >
          <tbody>
            <tr style={{ borderBottom: "1px solid #E3E3E3" }}>
              <td style={{ padding: "8px 0", color: "#475569" }}>Commande</td>
              <td style={{ padding: "8px 0", fontWeight: 700, textAlign: "right" }}>
                #{props.orderNumber}
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid #E3E3E3" }}>
              <td style={{ padding: "8px 0", color: "#475569" }}>Formule</td>
              <td style={{ padding: "8px 0", fontWeight: 600, textAlign: "right" }}>
                {props.planLabel}
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid #E3E3E3" }}>
              <td style={{ padding: "8px 0", color: "#475569" }}>Connexions</td>
              <td style={{ padding: "8px 0", fontWeight: 600, textAlign: "right" }}>
                {props.devicesCount} écran{props.devicesCount > 1 ? "s" : ""}
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid #E3E3E3" }}>
              <td style={{ padding: "8px 0", color: "#475569" }}>Règlement souhaité</td>
              <td style={{ padding: "8px 0", fontWeight: 600, textAlign: "right" }}>
                {props.paymentMethodLabel}
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid #E3E3E3" }}>
              <td style={{ padding: "8px 0", color: "#475569" }}>Statut</td>
              <td style={{ padding: "8px 0", fontWeight: 700, color: "#B45309", textAlign: "right" }}>
                En attente de règlement
              </td>
            </tr>
            <tr>
              <td style={{ padding: "10px 0", fontWeight: 700 }}>Montant TTC</td>
              <td style={{ padding: "10px 0", fontWeight: 700, fontSize: "16px", textAlign: "right" }}>
                {props.totalPriceEur.toFixed(2)} €
              </td>
            </tr>
          </tbody>
        </table>

        {/* Amber Instructions Box */}
        <div
          style={{
            backgroundColor: "#FFFBEB",
            border: "1px solid #F59E0B",
            borderRadius: "6px",
            padding: "16px",
            marginBottom: "20px",
            fontSize: "14px",
            lineHeight: "1.6",
            color: "#78350F",
          }}
        >
          <p style={{ margin: "0 0 8px 0", fontWeight: 700 }}>
            Instructions de paiement
          </p>
          <p style={{ margin: "0 0 6px 0" }}>
            1. Votre lien de paiement sécurisé vous est envoyé d&apos;ici quelques minutes
            par e-mail (vérifiez votre boîte de réception ainsi que vos spams) et par
            WhatsApp.
          </p>
          <p style={{ margin: 0 }}>
            2. Vos identifiants d&apos;activation vous sont envoyés immédiatement après
            paiement.
          </p>
        </div>

        {/* Emerald WhatsApp CTA */}
        <div style={{ textAlign: "center" }}>
          <a
            href={waHref}
            style={{
              display: "inline-block",
              backgroundColor: "#7410DA",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "14px",
              padding: "12px 20px",
              borderRadius: "6px",
            }}
          >
            Recevoir mon lien pour #{props.orderNumber} sur WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
