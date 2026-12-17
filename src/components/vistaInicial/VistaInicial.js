import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./VistaInicial.css";
import logo from "../../assets/vista-inicial-logo.webp";
import oficina from "../../assets/vista-inicial-oficina.webp";
import retrato from "../../assets/vista-inicial-dr-farina.webp";
import pdfInforme from "../../assets/VISTA INICIAL 2026.pdf";

const PAGE_TITLE = "Vista Inicial 2026 | Diagnóstico Penal | Fariña Balbi";
const PAGE_DESCRIPTION =
  "Vista Inicial 2026: diagnóstico de tu causa penal en La Plata, estrategia de defensa y presupuesto integral. Pago único. Urgencias 24hs: consultá por WhatsApp.";
const CANONICAL_URL = "https://www.estudiofarinabalbi.com/vista-inicial";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=5492215619155&text=" +
  encodeURIComponent(
    "Hola Dr. Julián Farina Balbi, quisiera solicitar el Informe de Vista Inicial 2026 para mi caso."
  );

const QUE_INCLUYE = [
  {
    titulo: "Copias del expediente en PDF",
    texto:
      "Acceso directo al contenido real de tu causa, para que vos y tu familia tengan la información sin intermediarios.",
  },
  {
    titulo: "Diagnóstico del caso",
    texto:
      "Un análisis claro y preciso de tu situación actual: gravedad del hecho, nivel de compromiso, riesgos sobre la libertad, y probabilidades reales de éxito o condena. Sin rodeos, sin falsas esperanzas, sin alarmismo innecesario.",
  },
  {
    titulo: "Estrategia de defensa",
    texto:
      "Con ese diagnóstico como base, diseñamos un plan concreto de acción: una línea estratégica principal y alternativas, basadas en la experiencia del equipo y supervisadas personalmente por el Director de la firma, Magíster Dr. Julián Farina Balbi.",
  },
  {
    titulo: "Presupuesto integral",
    texto:
      "Una vez realizado el informe, recibirás un presupuesto personalizado para tu caso. En ese momento se fijará el valor total de la defensa en dólares, con condiciones claras desde el primer día: sabés cuánto cuesta todo, cómo y cuándo se paga, sin cambios ni sorpresas. El monto es fijo e inamovible.",
  },
];

const DEFENSA_INTEGRAL = [
  "Defensa penal integral y efectiva durante todo el proceso —denuncia a sentencia, recursos de revisión y ejecución de la pena privativa de libertad.",
  "Asesoramiento ininterrumpido al imputado y familiar en forma permanente por el equipo, sin intermediarios.",
  "Apoyo científico en peritos expertos y experimentados en causas penales de este tipo.",
  "Acompañamiento y asesoría profesional en todas las audiencias que se celebren.",
  "Trabajo de creación y presentación de versiones alternativas a los hechos denunciados.",
  "Defensa de los pedidos de prisión preventiva, y recursos ante la Cámara de Apelaciones.",
  "En caso de encarcelamiento previo, litigamos la excarcelación y morigeración de prisión.",
  "Negociación y litigio de todas las salidas alternativas que sean convenientes.",
  "Ofrecimiento de pruebas, preparación y entrevistas con testigos de la defensa para juicio.",
  "Preparación estratégica del juicio oral acorde a la prueba de la defensa y consejo de perito.",
  "Litigación efectiva en todas las jornadas de debate oral.",
  "En caso de condena se incluye la revisión y el Recurso de Casación ante el superior provincial.",
  "Si el cliente debe cumplir pena, también incluye su acompañamiento en esta etapa. Peleamos por sus beneficios liberatorios y condiciones de encierro (visitas, alojamiento, seguridad, etc.).",
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vista Inicial 2026 – Diagnóstico Penal",
  serviceType: "Diagnóstico e informe jurídico penal",
  description: PAGE_DESCRIPTION,
  url: CANONICAL_URL,
  provider: {
    "@type": "LegalService",
    name: "Estudio Jurídico Fariña Balbi",
    url: "https://www.estudiofarinabalbi.com",
    telephone: "+5492215619155",
    email: "drfarinabalbi@gmail.com",
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "Plaza Paso Nro. 159, Piso 5, Oficina B",
        addressLocality: "La Plata",
        addressRegion: "Buenos Aires",
        addressCountry: "AR",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Avenida Callao Nro. 569, Piso 3",
        addressLocality: "Ciudad Autónoma de Buenos Aires",
        addressRegion: "CABA",
        addressCountry: "AR",
      },
    ],
  },
  areaServed: ["La Plata", "Provincia de Buenos Aires", "CABA", "Argentina"],
  offers: {
    "@type": "Offer",
    price: "500000",
    priceCurrency: "ARS",
    description: "Pago único por el Informe de Vista Inicial 2026",
  },
};

function IconDocument() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  );
}

function IconTarget() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </svg>
  );
}

function IconCard() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
      <line x1="6" y1="15" x2="10" y2="15" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconGlobe() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <polyline points="3 7 12 13 21 7" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconPin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

const INCLUDE_ICONS = [IconDocument, IconSearch, IconTarget, IconCard];

export default function VistaInicial() {
  return (
    <>
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={CANONICAL_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:url" content={CANONICAL_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.estudiofarinabalbi.com/vista-inicial-og.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Vista Inicial 2026 – El primer paso en tu defensa penal" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />
        <meta name="twitter:image" content="https://www.estudiofarinabalbi.com/vista-inicial-og.jpg" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <main className="vista-inicial-page">
        {/* HERO */}
        <section className="vi-hero" aria-labelledby="vi-hero-title">
          <div className="vi-hero-bg" aria-hidden="true">
            <img className="vi-hero-bg-img" src={oficina} alt="" />
            <div className="vi-hero-grid"></div>
            <div className="vi-hero-glow vi-hero-glow--one"></div>
            <div className="vi-hero-glow vi-hero-glow--two"></div>
          </div>

          <div className="vi-hero-inner">
            <div className="vi-hero-brand">
              <img
                className="vi-hero-logo"
                src={logo}
                alt="Logo del Estudio Jurídico Fariña Balbi"
                width="300"
                height="300"
              />
              <span className="vi-hero-web">www.estudiofarinabalbi.com</span>
            </div>

            <h1 id="vi-hero-title" className="vi-hero-title">
              El primer paso en tu defensa penal
            </h1>
            <p className="vi-hero-lead">
              Antes de decidir qué hacer con tu causa, necesitás saber esto.
            </p>

            <div className="vi-hero-actions">
              <a
                className="vi-btn vi-btn--whatsapp"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-whatsapp" aria-hidden="true"></i>
                Solicitar mi diagnóstico
              </a>
              <a
                className="vi-btn vi-btn--ghost"
                href={pdfInforme}
                download="Vista-Inicial-2026-Estudio-Farina-Balbi.pdf"
              >
                <i className="fas fa-file-pdf" aria-hidden="true"></i>
                Descargar PDF
              </a>
            </div>
          </div>
        </section>

        <div className="vi-content">
          {/* INTRO */}
          <section className="vi-intro" aria-label="Presentación del informe">
            <p className="vi-intro-lead">
              Muchos abogados te dan un presupuesto sin ver tu expediente.{" "}
              <strong>Nosotros no.</strong>
            </p>

            <div className="vi-copy">
              <p>
                Porque sin estudiar la causa, cualquier número que te den es una
                promesa vacía, en el aire, y cualquier estrategia será
                improvisada. No es serio ni profesional.
              </p>
              <p>
                Este informe es un <strong>DIAGNÓSTICO</strong>, para que vos
                sepas exactamente dónde estás parado. Y para que nosotros podamos
                explicarte si realmente se puede hacer algo, si vale la pena
                hacerlo, y en ese caso qué.
              </p>
            </div>
          </section>

          {/* POR QUÉ ES EL PRIMER PASO */}
          <section className="vi-section vi-split" aria-labelledby="vi-porque-titulo">
            <div className="vi-split-head">
              <h2 id="vi-porque-titulo" className="vi-section-title">
                ¿Por qué es el primer paso?
              </h2>
            </div>
            <div className="vi-copy">
              <p>
                Nadie va al quirófano sin un diagnóstico previo. En derecho penal
                pasa lo mismo.
              </p>
              <p>
                Antes de hablar de honorarios, de estrategias o de defensa, lo
                principal es saber si se puede hacer algo, y qué se puede hacer.
                Sin eso, todo lo que hagas en tu causa será improvisado y débil.
              </p>
              <p>
                Este informe te da la base para tomar decisiones importantes: qué
                hacer, qué no hacer, cómo hacerlo, por qué motivos, qué variantes
                existen y si conviene actuar rápido o esperar.
              </p>
            </div>
          </section>

          {/* QUÉ INCLUYE EL INFORME */}
          <section className="vi-section" aria-labelledby="vi-incluye-titulo">
            <h2 id="vi-incluye-titulo" className="vi-section-title">
              ¿Qué incluye el Informe?
            </h2>

            <div className="vi-includes-grid">
              {QUE_INCLUYE.map((item, index) => {
                const Icon = INCLUDE_ICONS[index];
                return (
                  <article className="vi-include-card" key={item.titulo}>
                    <span className="vi-include-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <h3 className="vi-include-title">{item.titulo}</h3>
                    <p className="vi-include-text">{item.texto}</p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* IMPORTANTE */}
          <aside className="vi-important" aria-label="Información importante">
            <div className="vi-important-icon" aria-hidden="true">
              <svg viewBox="0 0 100 100" focusable="false">
                <path
                  d="M50 0C54.5 33 66 45.5 100 50 66 54.5 54.5 67 50 100 45.5 67 34 54.5 0 50 34 45.5 45.5 33 50 0Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="vi-important-body">
              <h2 className="vi-important-title">Importante</h2>
              <p className="vi-important-text">
                Los procesos penales pueden durar varios años. A diferencia de
                quienes cobran por etapas —donde nunca sabés cuánto vas a
                terminar pagando—, nuestro presupuesto te da absoluta
                previsibilidad desde el inicio.
              </p>
            </div>
          </aside>

          {/* QUÉ CUBRE LA DEFENSA INTEGRAL */}
          <section className="vi-section" aria-labelledby="vi-cobertura-titulo">
            <h2 id="vi-cobertura-titulo" className="vi-section-title">
              ¿Qué cubre la defensa integral?
            </h2>

            <div className="vi-coverage-panel">
              <ul className="vi-coverage-list">
                {DEFENSA_INTEGRAL.map((item) => (
                  <li key={item}>
                    <span className="vi-check" aria-hidden="true">
                      <IconCheck />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* PRECIO + CTA */}
          <section className="vi-cta-card" aria-label="Pago único por el informe">
            <div className="vi-cta-content">
              <p className="vi-price">
                <span className="vi-price-label">
                  Pago único por el informe:
                </span>
                <strong className="vi-price-amount">$ 500.000</strong>
              </p>

              <div className="vi-cta-row">
                <a
                  className="vi-btn vi-btn--whatsapp"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-whatsapp" aria-hidden="true"></i>
                  Solicitar mi diagnóstico
                </a>
                <a
                  className="vi-btn vi-btn--glass"
                  href={pdfInforme}
                  download="Vista-Inicial-2026-Estudio-Farina-Balbi.pdf"
                >
                  <i className="fas fa-file-pdf" aria-hidden="true"></i>
                  Descargar PDF
                </a>
              </div>
            </div>
          </section>

          {/* CIERRE CON RETRATO */}
          <section className="vi-closing" aria-label="Mensaje del estudio">
            <div className="vi-closing-text">
              <p>
                En este momento seguro tengas más preguntas que respuestas sobre
                tu caso. <strong>Este informe es exactamente para eso.</strong>
              </p>
              <p>Será un honor acompañarte en esta causa.</p>
            </div>
            <div className="vi-closing-photo">
              <img
                src={retrato}
                alt="Dr. Julián Farina Balbi, abogado penalista en La Plata"
                width="720"
                height="1080"
              />
            </div>
          </section>

          {/* CONTACTO */}
          <section className="vi-section vi-contact" aria-labelledby="vi-contacto-titulo">
            <h2 id="vi-contacto-titulo" className="vi-section-title">
              Contacto y consultas
            </h2>

            <div className="vi-contact-grid">
              <Link className="vi-contact-card" to="/">
                <span className="vi-contact-icon" aria-hidden="true">
                  <IconGlobe />
                </span>
                <span className="vi-contact-label">Website</span>
                <span className="vi-contact-value">
                  https://estudiofarinabalbi.com
                </span>
              </Link>

              <a
                className="vi-contact-card"
                href="mailto:drfarinabalbi@gmail.com"
              >
                <span className="vi-contact-icon" aria-hidden="true">
                  <IconMail />
                </span>
                <span className="vi-contact-label">Email</span>
                <span className="vi-contact-value">
                  drfarinabalbi@gmail.com
                </span>
              </a>

              <a
                className="vi-contact-card"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="vi-contact-icon" aria-hidden="true">
                  <IconPhone />
                </span>
                <span className="vi-contact-label">Tel / WhatsApp</span>
                <span className="vi-contact-value">(+54) 221 561-9155</span>
              </a>
            </div>

            <address className="vi-addresses">
              <span className="vi-address-item">
                <span className="vi-address-icon" aria-hidden="true">
                  <IconPin />
                </span>
                Plaza Paso Nro. 159, Piso 5, Oficina B, La Plata.
              </span>
              <span className="vi-address-item">
                <span className="vi-address-icon" aria-hidden="true">
                  <IconPin />
                </span>
                Avenida Callao Nro. 569, Piso 3, CABA.
              </span>
            </address>
          </section>

          <footer className="vi-footer">
            <img
              className="vi-footer-logo"
              src={logo}
              alt="Logo del Estudio Jurídico Fariña Balbi"
              width="300"
              height="300"
            />
          </footer>
        </div>
      </main>
    </>
  );
}
