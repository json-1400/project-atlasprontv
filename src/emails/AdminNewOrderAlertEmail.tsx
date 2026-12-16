export interface AdminNewOrderAlertProps {
  orderId: string;
  orderNumber: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  planLabel: string;
  paymentMethodLabel: string;
  totalPriceEur: number;
  couponCode: string | null;
}

export function AdminNewOrderAlertEmail(props: AdminNewOrderAlertProps) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px", backgroundColor: "#F6F6F7" }}>
      <div
        style={{
          maxWidth: "560px",
          margin: "0 auto",
          backgroundColor: "#FFFFFF",
          border: "1px solid #E3E3E3",
          borderRadius: "8px",
          padding: "20px",
        }}
      >
        <h2 style={{ margin: "0 0 12px 0", color: "#0F172A" }}>
          Nouvelle demande #{props.orderNumber} — {props.totalPriceEur.toFixed(2)} €
        </h2>
        <p style={{ margin: "4px 0", fontSize: "14px" }}>
          <strong>Client :</strong> {props.customerName} ({props.customerEmail})
        </p>
        <p style={{ margin: "4px 0", fontSize: "14px" }}>
          <strong>Téléphone / WhatsApp :</strong> {props.customerPhone}
        </p>
        <p style={{ margin: "4px 0", fontSize: "14px" }}>
          <strong>Formule :</strong> {props.planLabel}
        </p>
        <p style={{ margin: "4px 0", fontSize: "14px" }}>
          <strong>Paiement souhaité :</strong> {props.paymentMethodLabel}
        </p>
        {props.couponCode ? (
          <p style={{ margin: "4px 0", fontSize: "14px" }}>
            <strong>Code promo :</strong> {props.couponCode}
          </p>
        ) : null}
        <p style={{ margin: "16px 0 0 0" }}>
          <a
            href={`https://www.atlasprontv.net/admin/orders/${props.orderId}`}
            style={{
              display: "inline-block",
              backgroundColor: "#7410DA",
              color: "#FFFFFF",
              padding: "10px 16px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 700,
            }}
          >
            Traiter dans Polaris Admin
          </a>
        </p>
      </div>
    </div>
  );
}
