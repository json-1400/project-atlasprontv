export interface RenewalReminderEmailProps {
  orderNumber: number;
  customerName: string;
  planLabel: string;
  activationEndFormatted: string;
}

export function RenewalReminderEmail(props: RenewalReminderEmailProps) {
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
          ATLASPRONTV — RENOUVELLEMENT
        </p>
        <h1 style={{ margin: "0 0 12px 0", fontSize: "20px", color: "#0F172A" }}>
          Votre abonnement #{props.orderNumber} arrive à échéance
        </h1>
        <p style={{ margin: "0 0 16px 0", fontSize: "14px", lineHeight: "1.6", color: "#1E293B" }}>
          Bonjour {props.customerName}, votre formule <strong>{props.planLabel}</strong>{" "}
          arrive à échéance le <strong>{props.activationEndFormatted}</strong>.
        </p>
        <p style={{ margin: "0 0 20px 0", fontSize: "14px", lineHeight: "1.6", color: "#475569" }}>
          Aucune connexion à un espace client n&apos;est requise : vous pouvez prolonger
          directement en moins d&apos;une minute sans coupure.
        </p>

        <div style={{ textAlign: "center" }}>
          <a
            href="https://www.atlasprontv.net/abonnements/prolongation"
            style={{
              display: "inline-block",
              backgroundColor: "#7410DA",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "14px",
              padding: "12px 22px",
              borderRadius: "8px",
            }}
          >
            Prolonger mon abonnement
          </a>
        </div>
      </div>
    </div>
  );
}
