export interface ActivationEmailProps {
  orderNumber: number;
  customerName: string;
  planLabel: string;
  devicesCount: number;
  activationCode: string;
  activationEndFormatted: string;
  xtreamHost: string | null;
  xtreamUsername: string | null;
  xtreamPassword: string | null;
  m3uUrl: string | null;
}

export function ActivationEmail(props: ActivationEmailProps) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "24px", backgroundColor: "#F6F6F7", color: "#0F172A" }}>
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
          ATLAS PRO ONTV NET — ACTIVATION
        </p>
        <h1 style={{ margin: "0 0 12px 0", fontSize: "20px" }}>
          Votre abonnement #{props.orderNumber} est activé
        </h1>
        <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "#1E293B" }}>
          Bonjour {props.customerName}, merci pour votre règlement. Voici vos
          identifiants pour <strong>{props.planLabel}</strong> ({props.devicesCount} écran
          {props.devicesCount > 1 ? "s" : ""}), valables jusqu&apos;au{" "}
          <strong>{props.activationEndFormatted}</strong>.
        </p>

        <div
          style={{
            backgroundColor: "#F3E8FF",
            border: "1px solid #7410DA",
            borderRadius: "6px",
            padding: "16px",
            marginBottom: "16px",
          }}
        >
          <p style={{ margin: "0 0 4px 0", fontSize: "12px", color: "#7410DA", fontWeight: 700 }}>
            CODE D&apos;ACTIVATION PIN (ONTV / MAX / 9X)
          </p>
          <p style={{ margin: 0, fontSize: "22px", fontWeight: 700, letterSpacing: "1px" }}>
            {props.activationCode}
          </p>
        </div>

        {props.xtreamHost || props.m3uUrl ? (
          <div
            style={{
              backgroundColor: "#F6F6F7",
              border: "1px solid #E3E3E3",
              borderRadius: "6px",
              padding: "14px",
              marginBottom: "16px",
              fontSize: "13px",
            }}
          >
            <p style={{ margin: "0 0 6px 0", fontWeight: 700 }}>
              Paramètres Xtream / M3U (Smart TV Samsung, LG, iOS, PC)
            </p>
            {props.xtreamHost ? <p style={{ margin: "2px 0" }}>Hôte : {props.xtreamHost}</p> : null}
            {props.xtreamUsername ? <p style={{ margin: "2px 0" }}>Utilisateur : {props.xtreamUsername}</p> : null}
            {props.xtreamPassword ? <p style={{ margin: "2px 0" }}>Mot de passe : {props.xtreamPassword}</p> : null}
            {props.m3uUrl ? <p style={{ margin: "2px 0", wordBreak: "break-all" }}>Lien M3U : {props.m3uUrl}</p> : null}
          </div>
        ) : null}

        <p style={{ margin: "0 0 12px 0", fontSize: "13px", color: "#475569" }}>
          Code Downloader officiel Atlas Pro ONTV v4.0.2 : <strong>822648</strong>.
          Rappel : un code PIN 12 chiffres ne s&apos;utilise pas dans IPTV Smarters Pro
          (utilisez Xtream Codes pour ce lecteur).
        </p>

        <a
          href="https://www.atlasprontv.net/applications/ontv-apk"
          style={{
            display: "inline-block",
            backgroundColor: "#7410DA",
            color: "#FFFFFF",
            padding: "10px 18px",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: 700,
          }}
        >
          Voir le guide d&apos;installation
        </a>
      </div>
    </div>
  );
}
