export interface AdminNewChatAlertProps {
  sessionId: string;
  visitorName: string;
  visitorEmail: string;
  visitorPhone: string | null;
  pagePath: string;
  initialMessage: string;
}

export function AdminNewChatAlertEmail(props: AdminNewChatAlertProps) {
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
        <p style={{ margin: "0 0 6px 0", fontSize: "12px", color: "#7410DA", fontWeight: 700 }}>
          CHAT EN DIRECT — ATLASPRONTV
        </p>
        <h2 style={{ margin: "0 0 12px 0", color: "#0F172A", fontSize: "18px" }}>
          Nouveau message de {props.visitorName}
        </h2>
        <p style={{ margin: "4px 0", fontSize: "14px" }}>
          <strong>E-mail :</strong> {props.visitorEmail}
        </p>
        {props.visitorPhone ? (
          <p style={{ margin: "4px 0", fontSize: "14px" }}>
            <strong>WhatsApp / Tél. :</strong> {props.visitorPhone}
          </p>
        ) : null}
        <p style={{ margin: "4px 0", fontSize: "14px" }}>
          <strong>Page consultée :</strong> {props.pagePath}
        </p>
        <div
          style={{
            marginTop: "12px",
            padding: "12px",
            backgroundColor: "#F6F6F7",
            border: "1px solid #E3E3E3",
            borderRadius: "6px",
            fontSize: "14px",
            color: "#0F172A",
            whiteSpace: "pre-wrap",
          }}
        >
          {props.initialMessage}
        </div>
        <p style={{ margin: "16px 0 0 0" }}>
          <a
            href={`https://www.atlasprontv.net/admin/chat?session=${props.sessionId}`}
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
            Répondre dans Polaris Admin
          </a>
        </p>
      </div>
    </div>
  );
}
