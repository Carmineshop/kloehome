import { CheckCircle2, Minus } from "lucide-react";

export const metadata = {
  title: "Falomme — Meno confusione. Più cura.",
  description:
    "Un kit essenziale di skincare maschile formulato con ingredienti attivi naturali. Routine semplice, risultati concreti. Entra nella lista d'attesa.",
};

const PAINS = [
  "Troppi prodotti tra cui scegliere.",
  "Routine complesse e poco sostenibili.",
  "Promesse irrealistiche su cui non puoi fare affidamento.",
  "Texture sgradevoli pensate per un altro tipo di pelle.",
];

const BENEFITS = [
  {
    title: "Un solo kit.",
    body: "Detergente, siero e idratante. Tutto ciò che serve, niente di più.",
  },
  {
    title: "Ingredienti attivi naturali.",
    body: "Formulazioni studiate per la pelle dell'uomo. Non generiche. Non approssimative.",
  },
  {
    title: "Routine in tre minuti.",
    body: "Il tuo tempo è limitato. Il sistema è già stato pensato per te.",
  },
];

export default function ProblemaPage() {
  return (
    <div
      style={{
        backgroundColor: "#F2F2EE",
        color: "#1A1F1C",
        fontFamily: "var(--font-sans, 'Outfit', sans-serif)",
      }}
      className="min-h-screen"
    >
      {/* ── HERO ── */}
      <section
        style={{ backgroundColor: "#1A1F1C", color: "#F2F2EE" }}
        className="px-6 py-24 md:py-36 text-center"
      >
        <div className="max-w-2xl mx-auto">
          <span
            style={{
              border: "1px solid #2C3E31",
              color: "#E8D4B8",
              letterSpacing: "0.12em",
              fontSize: "0.7rem",
            }}
            className="inline-block uppercase px-4 py-1.5 rounded-full mb-10 font-medium"
          >
            Accesso anticipato
          </span>

          <h1
            style={{ lineHeight: 1.1, letterSpacing: "-0.02em", color: "#F2F2EE" }}
            className="text-4xl md:text-6xl font-bold mb-8"
          >
            La skincare maschile non dovrebbe essere così complicata.
          </h1>

          <p
            style={{ color: "#9AA89D", lineHeight: 1.7, maxWidth: "38ch", margin: "0 auto" }}
            className="text-lg md:text-xl mb-12"
          >
            Falomme è il kit essenziale che riduce la confusione e restituisce ordine alla tua routine quotidiana.
          </p>

          <a
            href="#lista"
            style={{
              backgroundColor: "#2C3E31",
              color: "#F2F2EE",
            }}
            className="inline-block px-10 py-4 rounded-full font-semibold text-sm tracking-wide transition-colors duration-200 ease-in-out hover:bg-[#3a5040]"
          >
            Entra nella lista d'attesa
          </a>
        </div>
      </section>

      {/* ── SEPARATORE ── */}
      <div style={{ height: "1px", backgroundColor: "#D8D8D2" }} />

      {/* ── IL PROBLEMA ── */}
      <section className="px-6 py-20 md:py-28 max-w-3xl mx-auto">
        <p
          style={{ color: "#2C3E31", letterSpacing: "0.1em", fontSize: "0.72rem" }}
          className="uppercase font-semibold mb-6"
        >
          Il problema
        </p>
        <h2
          style={{ letterSpacing: "-0.02em", lineHeight: 1.2, color: "#1A1F1C" }}
          className="text-3xl md:text-4xl font-bold mb-12"
        >
          Il mercato skincare amplifica la confusione invece di risolverla.
        </h2>

        <ul className="flex flex-col gap-5">
          {PAINS.map((pain) => (
            <li
              key={pain}
              style={{ borderBottom: "1px solid #D8D8D2" }}
              className="flex items-start gap-4 pb-5"
            >
              <Minus
                style={{ color: "#C0B5A8", flexShrink: 0, marginTop: "3px" }}
                size={18}
              />
              <span style={{ color: "#3A4A3E", lineHeight: 1.6 }} className="text-base md:text-lg">
                {pain}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── LA SOLUZIONE ── */}
      <section
        style={{ backgroundColor: "#E8D4B8" }}
        className="px-6 py-20 md:py-28"
      >
        <div className="max-w-3xl mx-auto">
          <p
            style={{ color: "#2C3E31", letterSpacing: "0.1em", fontSize: "0.72rem" }}
            className="uppercase font-semibold mb-6"
          >
            La risposta
          </p>
          <h2
            style={{ letterSpacing: "-0.02em", lineHeight: 1.2, color: "#1A1F1C" }}
            className="text-3xl md:text-4xl font-bold mb-16"
          >
            Meno decisioni. Più continuità.
          </h2>

          <div className="flex flex-col gap-8">
            {BENEFITS.map((b, i) => (
              <div
                key={b.title}
                style={{
                  borderTop: "1px solid #C8B89E",
                  paddingTop: "2rem",
                  display: "grid",
                  gridTemplateColumns: "2rem 1fr",
                  gap: "1.5rem",
                  alignItems: "start",
                }}
              >
                <span
                  style={{
                    color: "#2C3E31",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    paddingTop: "4px",
                  }}
                >
                  0{i + 1}
                </span>
                <div>
                  <h3
                    style={{ color: "#1A1F1C", letterSpacing: "-0.01em" }}
                    className="text-xl font-bold mb-2"
                  >
                    {b.title}
                  </h3>
                  <p style={{ color: "#5A4A38", lineHeight: 1.7 }} className="text-base">
                    {b.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEDSIDE TABLE ── */}
      <section className="px-6 py-12 md:py-20 max-w-4xl mx-auto">
        <div style={{ border: "1px solid #D8D8D2", backgroundColor: "#F2F2EE" }} className="flex flex-col md:flex-row gap-0 items-stretch overflow-hidden">
          <div className="w-full md:w-1/2">
            <img
              src="https://cdn.shopify.com/s/files/1/1051/2492/1683/files/dark-wall-bedside-table_925x_cd484193-1d91-4896-ac18-8c8440cc0097.jpg?v=1772553016"
              alt="Bedside Table"
              className="w-full h-[400px] md:h-full object-cover"
            />
          </div>
          <div className="w-full md:w-1/2 flex flex-col items-start justify-center p-8 md:p-12">
            <span style={{ color: "#2C3E31", letterSpacing: "0.1em", fontSize: "0.72rem" }} className="uppercase font-semibold mb-3">
              In primo piano
            </span>
            <h3 style={{ color: "#1A1F1C", letterSpacing: "-0.01em", lineHeight: 1.1 }} className="text-3xl md:text-4xl font-bold mb-4">
              Bedside Table
            </h3>
            <p style={{ color: "#6B7B6E", lineHeight: 1.6 }} className="text-base mb-8">
              Wooden bedside table. Un complemento essenziale, materico e minimale, perfettamente coerente con il posizionamento sobrio e funzionale del brand. Linee decise, materiali resistenti.
            </p>
            <div className="flex w-full items-center pl-2 justify-between border-t border-[#D8D8D2] pt-6 mt-auto">
              <span style={{ color: "#1A1F1C", fontSize: "1.3rem" }} className="font-bold">
                €69.99
              </span>
              <a
                href="#lista"
                style={{ backgroundColor: "#2C3E31", color: "#F2F2EE" }}
                className="px-8 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 hover:bg-[#3a5040]"
              >
                Ordina ora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── KIT ── */}
      <section className="px-6 py-20 md:py-28 max-w-3xl mx-auto">
        <p
          style={{ color: "#2C3E31", letterSpacing: "0.1em", fontSize: "0.72rem" }}
          className="uppercase font-semibold mb-6"
        >
          Il kit
        </p>
        <h2
          style={{ letterSpacing: "-0.02em", lineHeight: 1.2, color: "#1A1F1C" }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Tre prodotti. Una routine completa.
        </h2>
        <p style={{ color: "#6B7B6E", lineHeight: 1.7 }} className="text-lg mb-12 max-w-xl">
          Tutto ciò che serve davvero, senza eccessi e senza indecisione. Formulazioni italiane, ingredienti attivi naturali, pensati per la pelle dell'uomo.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ backgroundColor: "#D8D8D2" }}>
          {["Detergente", "Siero", "Idratante"].map((product) => (
            <div
              key={product}
              style={{ backgroundColor: "#F2F2EE" }}
              className="p-8"
            >
              {/* Placeholder visivo prodotto */}
              <div
                style={{
                  width: "100%",
                  aspectRatio: "3/4",
                  backgroundColor: "#E8E8E4",
                  marginBottom: "1.5rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ color: "#A8A8A0", fontSize: "0.75rem", letterSpacing: "0.08em" }}>
                  {product.toUpperCase()}
                </span>
              </div>
              <p
                style={{ color: "#1A1F1C", letterSpacing: "-0.01em" }}
                className="font-semibold text-base"
              >
                {product}
              </p>
              <p style={{ color: "#9AA89D", fontSize: "0.85rem", marginTop: "4px" }}>
                Falomme Kit
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FORM ATTESA ── */}
      <section
        id="lista"
        style={{ backgroundColor: "#1A1F1C", color: "#F2F2EE" }}
        className="px-6 py-20 md:py-32 scroll-mt-8"
      >
        <div className="max-w-xl mx-auto text-center">
          <p
            style={{ color: "#E8D4B8", letterSpacing: "0.1em", fontSize: "0.72rem" }}
            className="uppercase font-semibold mb-6"
          >
            Accesso anticipato
          </p>
          <h2
            style={{ letterSpacing: "-0.02em", lineHeight: 1.15, color: "#F2F2EE" }}
            className="text-3xl md:text-4xl font-bold mb-5"
          >
            Entra nella lista d'attesa.
          </h2>
          <p style={{ color: "#9AA89D", lineHeight: 1.7 }} className="text-base mb-10">
            Non siamo ancora pronti per il lancio. Lascia la tua email: avrai accesso prioritario e condizioni riservate.
          </p>

          <form action="#" className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              placeholder="la.tua@email.it"
              style={{
                flex: 1,
                backgroundColor: "#2A2F2C",
                border: "1px solid #3A4A3E",
                color: "#F2F2EE",
                borderRadius: "9999px",
                padding: "1rem 1.5rem",
                fontSize: "0.95rem",
                outline: "none",
              }}
              className="placeholder:text-neutral-600 focus:border-[#2C3E31]"
            />
            <button
              type="submit"
              style={{
                backgroundColor: "#2C3E31",
                color: "#F2F2EE",
              }}
              className="rounded-full px-8 py-4 font-semibold text-sm tracking-wide whitespace-nowrap border-none cursor-pointer transition-colors duration-200 ease-in-out hover:bg-[#3a5040]"
            >
              Unisciti
            </button>
          </form>

          <div
            style={{ color: "#6B7B6E", fontSize: "0.8rem", marginTop: "1.5rem" }}
            className="flex items-center justify-center gap-2"
          >
            <CheckCircle2 size={14} style={{ color: "#2C3E31" }} />
            <span>Nessun impegno. Zero spam.</span>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{ borderTop: "1px solid #D8D8D2", backgroundColor: "#F2F2EE" }}
        className="px-6 py-8"
      >
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p style={{ color: "#9AA89D", fontSize: "0.8rem" }}>
            © {new Date().getFullYear()} Falomme. Tutti i diritti riservati.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              style={{ color: "#9AA89D" }}
              className="text-sm transition-colors duration-150 hover:text-[#1A1F1C]"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}