export interface ChatAdminReplyEmailProps {
  visitorName: string;
  lastVisitorQuestion: string | null;
  adminReply: string;
}

export function ChatAdminReplyEmail(props: ChatAdminReplyEmailProps) {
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
          SUPPORT ATLASPRONTV
        </p>
        <h1 style={{ margin: "0 0 12px 0", fontSize: "20px", color: "#0F172A" }}>
          Réponse à votre question sur le chat
        </h1>
        <p style={{ margin: "0 0 16px 0", fontSize: "14px", lineHeight: "1.6", color: "#1E293B" }}>
          Bonjour {props.visitorName}, notre équipe vient de répondre à votre message :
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

        {props.lastVisitorQuestion ? (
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
            <strong>Votre message :</strong>
            <br />
            {props.lastVisitorQuestion}
          </div>
        ) : null}

        <div style={{ textAlign: "center" }}>
          <a
            href="https://www.atlasprontv.net/abonnements/12-mois"
            style={{
              display: "inline-block",
              backgroundColor: "#7410DA",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "14px",
              padding: "11px 20px",
              borderRadius: "6px",
            }}
          >
            Retourner sur ATLASPRONTV
          </a>
        </div>
      </div>
    </div>
  );
}
