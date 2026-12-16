export interface TicketConfirmationEmailProps {
  ticketNumber: number;
  customerName: string;
  subject: string;
  categoryLabel: string;
}

export function TicketConfirmationEmail(props: TicketConfirmationEmailProps) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "24px", backgroundColor: "#F6F6F7", color: "#0F172A" }}>
      <div
        style={{
          maxWidth: "560px",
          margin: "0 auto",
          backgroundColor: "#FFFFFF",
          border: "1px solid #E3E3E3",
          borderRadius: "8px",
          padding: "24px",
        }}
      >
        <p style={{ margin: "0 0 8px 0", fontSize: "12px", color: "#7410DA", fontWeight: 700 }}>
          SUPPORT ATLAS PRO ONTV NET
        </p>
        <h1 style={{ margin: "0 0 12px 0", fontSize: "20px" }}>
          Ticket #{props.ticketNumber} bien reçu
        </h1>
        <p style={{ margin: "0 0 12px 0", fontSize: "14px", color: "#1E293B" }}>
          Bonjour {props.customerName}, notre équipe francophone a bien enregistré votre
          demande concernant « {props.subject} » (catégorie : {props.categoryLabel}).
        </p>
        <p style={{ margin: 0, fontSize: "13px", color: "#475569" }}>
          Nous vous répondrons par e-mail ou WhatsApp dans les plus brefs délais.
        </p>
      </div>
    </div>
  );
}
