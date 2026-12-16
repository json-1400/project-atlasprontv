export interface PaymentLinkEmailProps {
  orderNumber: number;
  customerName: string;
  planLabel: string;
  totalPriceEur: number;
  paymentUrl: string;
}

export function PaymentLinkEmail(props: PaymentLinkEmailProps) {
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
          ATLASPRONTV — LIEN DE PAIEMENT SÉCURISÉ
        </p>
        <h1 style={{ margin: "0 0 12px 0", fontSize: "20px", color: "#0F172A" }}>
          Réglez votre commande #{props.orderNumber}
        </h1>
        <p style={{ margin: "0 0 16px 0", fontSize: "14px", lineHeight: "1.6", color: "#1E293B" }}>
          Bonjour {props.customerName}, voici votre lien sécurisé pour finaliser votre
          formule <strong>{props.planLabel}</strong> ({props.totalPriceEur.toFixed(2)} € TTC).
        </p>

        <div style={{ textAlign: "center", margin: "24px 0" }}>
          <a
            href={props.paymentUrl}
            style={{
              display: "inline-block",
              backgroundColor: "#7410DA",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "15px",
              padding: "13px 24px",
              borderRadius: "8px",
            }}
          >
            Payer maintenant — {props.totalPriceEur.toFixed(2)} €
          </a>
        </div>

        <p style={{ margin: "0 0 8px 0", fontSize: "13px", color: "#475569" }}>
          Dès confirmation du règlement, vos identifiants d&apos;activation vous sont
          envoyés immédiatement par e-mail et WhatsApp.
        </p>
        <p style={{ margin: 0, fontSize: "12px", color: "#64748B", wordBreak: "break-all" }}>
          Si le bouton ne s&apos;affiche pas : {props.paymentUrl}
        </p>
      </div>
    </div>
  );
}
