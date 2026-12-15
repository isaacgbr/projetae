import { useEffect, useState } from "react";

export function Maintenance() {
  const [copyStatus, setCopyStatus] = useState("");
  const emailAddress = "isaacgbr.dev@gmail.com";

  useEffect(() => {
    if (copyStatus !== "E-mail copiado!") return;

    const timeout = window.setTimeout(() => setCopyStatus(""), 2500);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus("E-mail copiado!");
    } catch {
      setCopyStatus("Não foi possível copiar. Selecione o endereço abaixo.");
    }
  }

  const whatsappMessage =
    "Olá, Isaac! Conheci o Projetaê e gostaria de conversar sobre um projeto digital.";
  const emailSubject = "Novo projeto | Projetaê";
  const emailBody =
    "Olá, Isaac!\n\nConheci o Projetaê e gostaria de conversar sobre o desenvolvimento de um projeto digital.\n\nMinha ideia: ";

  const whatsappUrl = `https://wa.me/5586995829526?text=${encodeURIComponent(whatsappMessage)}`;
  const emailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  return (
    <main className="maintenance">
      <header className="maintenance-header">
        <img src="/brand/projetae-logo.svg" alt="Projetaê" />
        <span className="maintenance-status">Em manutenção</span>
      </header>

      <section
        className="maintenance-content"
        aria-labelledby="maintenance-title"
      >
        <span className="maintenance-eyebrow">Uma nova fase</span>
        <h1 id="maintenance-title">
          Estamos preparando
          <br /> uma nova experiência.
        </h1>
        <p>
          O Projetaê está passando por uma reformulação. Enquanto isso, podemos
          conversar sobre sua próxima ideia.
        </p>
        <div className="maintenance-actions">
          <a
            className="maintenance-contact"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Conversar pelo WhatsApp <span aria-hidden="true">↗</span>
          </a>

          <div className="maintenance-email-group">
            <a
              className="maintenance-contact maintenance-contact-secondary"
              href={emailUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enviar e-mail <span aria-hidden="true">↗</span>
            </a>

            <button
              className="maintenance-copy-button"
              type="button"
              onClick={copyEmail}
              title="Copiar endereço de e-mail"
              aria-label="Copiar endereço de e-mail"
            >
              <span>
                {copyStatus === "E-mail copiado!"
                  ? "E-mail copiado!"
                  : "Copiar endereço"}
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {copyStatus === "E-mail copiado!" ? (
                  <path d="m5 12 4 4L19 6" />
                ) : (
                  <>
                    <rect x="8" y="8" width="12" height="12" rx="2" />
                    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                  </>
                )}
              </svg>
            </button>

            <span role="status" className="maintenance-copy-status">
              {copyStatus === "E-mail copiado!" ? copyStatus : ""}
            </span>

            {copyStatus && copyStatus !== "E-mail copiado!" && (
              <span role="status" className="maintenance-email-fallback">
                Copie manualmente: {emailAddress}
              </span>
            )}
          </div>
        </div>
      </section>

      <footer className="maintenance-footer">
        <span>Projetaê — Sua ideia começa aqui.</span>
        <span>© 2026 Projetaê</span>
      </footer>
    </main>
  );
}