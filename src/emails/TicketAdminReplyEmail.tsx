export interface TicketAdminReplyEmailProps {
  ticketNumber: number;
  customerName: string;
  subject: string;
  originalMessage: string;
  adminReply: string;
}

export function TicketAdminReplyEmail(props: TicketAdminReplyEmailProps) {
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
          SUPPORT ATLASPRONTV — TICKET #{props.ticketNumber}
        </p>
        <h1 style={{ margin: "0 0 12px 0", fontSize: "20px", color: "#0F172A" }}>
          Réponse à votre demande : {props.subject}
        </h1>
        <p style={{ margin: "0 0 16px 0", fontSize: "14px", lineHeight: "1.6", color: "#1E293B" }}>
          Bonjour {props.customerName}, voici la réponse de notre équipe technique :
        </p>

        <div
          style={{
            backgroundColor: "#F3E8FF",
            border: "1px solid #7410DA",
            borderRadius: "6px",
            padding: "16px",
            marginBottom: "16px",
            fontSize: "14px",
            lineHeight: "1.6",
            color: "#0F172A",
            whiteSpace: "pre-wrap",
          }}
        >
          {props.adminReply}
        </div>

        <div
          style={{
            backgroundColor: "#F6F6F7",
            border: "1px solid #E3E3E3",
            borderRadius: "6px",
            padding: "12px",
            marginBottom: "20px",
            fontSize: "13px",
            color: "#475569",
            whiteSpace: "pre-wrap",
          }}
        >
          <strong>Rappel de votre message :</strong>
          <br />
          {props.originalMessage}
        </div>

        <p style={{ margin: 0, fontSize: "12px", color: "#475569" }}>
          Besoin d&apos;un complément ? Vous pouvez répondre directement à cet e-mail ou
          ouvrir un suivi sur https://www.atlasprontv.net/support.
        </p>
      </div>
    </div>
  );
}
