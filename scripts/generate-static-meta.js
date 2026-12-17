const fs = require("fs");
const path = require("path");

const buildDir = path.join(__dirname, "..", "build");
const sourceFile = path.join(buildDir, "index.html");

const routes = [
  {
    path: "vista-inicial",
    title: "Vista Inicial 2026 | Diagnóstico Penal | Fariña Balbi",
    description:
      "Vista Inicial 2026: diagnóstico de tu causa penal en La Plata, estrategia de defensa y presupuesto integral. Pago único. Urgencias 24hs: consultá por WhatsApp.",
    canonical: "https://www.estudiofarinabalbi.com/vista-inicial",
    image: "https://www.estudiofarinabalbi.com/vista-inicial-og.jpg",
    extraMeta: [
      { attr: "property", key: "og:image:width", content: "1200" },
      { attr: "property", key: "og:image:height", content: "630" },
      {
        attr: "property",
        key: "og:image:alt",
        content: "Vista Inicial 2026 – El primer paso en tu defensa penal",
      },
    ],
  },
  {
    path: "diario",
    title: "Blog Jurídico - Artículos de Derecho Penal | Fariña Balbi",
    description:
      "Artículos y análisis sobre derecho penal, falsas denuncias, delitos sexuales y casos jurídicos relevantes en Argentina por el Dr. Julian Farina Balbi.",
    canonical: "https://www.estudiofarinabalbi.com/diario",
    image: "https://www.estudiofarinabalbi.com/image.png",
    extraMeta: [],
  },
];

const escapeAttr = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function replaceMeta(html, attr, key, content) {
  const re = new RegExp(
    `(<meta\\s+${attr}="${escapeRegExp(key)}"[^>]*?content=")[^"]*(")`
  );
  if (!re.test(html)) {
    throw new Error(`No se encontró la etiqueta meta ${attr}="${key}"`);
  }
  return html.replace(re, `$1${escapeAttr(content)}$2`);
}

function buildRouteHtml(template, route) {
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(route.title)}</title>`);
  html = replaceMeta(html, "name", "description", route.description);
  html = replaceMeta(html, "property", "og:title", route.title);
  html = replaceMeta(html, "property", "og:description", route.description);
  html = replaceMeta(html, "property", "og:url", route.canonical);
  html = replaceMeta(html, "property", "og:type", "website");
  html = replaceMeta(html, "property", "og:image", route.image);
  html = replaceMeta(html, "name", "twitter:card", "summary_large_image");
  html = replaceMeta(html, "name", "twitter:title", route.title);
  html = replaceMeta(html, "name", "twitter:description", route.description);
  html = replaceMeta(html, "name", "twitter:image", route.image);

  const canonicalRe = /(<link\s+rel="canonical"[^>]*?href=")[^"]*(")/;
  if (!canonicalRe.test(html)) {
    throw new Error('No se encontró la etiqueta link rel="canonical"');
  }
  html = html.replace(canonicalRe, `$1${escapeAttr(route.canonical)}$2`);

  const extraTags = (route.extraMeta || [])
    .map(
      (meta) =>
        `<meta ${meta.attr}="${meta.key}" data-rh="true" content="${escapeAttr(meta.content)}"/>`
    )
    .join("");
  if (extraTags) {
    html = html.replace("</head>", `${extraTags}</head>`);
  }

  return html;
}

if (!fs.existsSync(sourceFile)) {
  console.error("No se encontró build/index.html. Ejecutá primero el build.");
  process.exit(1);
}

const template = fs.readFileSync(sourceFile, "utf8");

for (const route of routes) {
  const html = buildRouteHtml(template, route);
  const targetDir = path.join(buildDir, route.path);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, "index.html"), html, "utf8");
  console.log(`SEO estático generado: /${route.path}/index.html`);
}
