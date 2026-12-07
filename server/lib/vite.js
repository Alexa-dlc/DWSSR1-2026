// Biblioteca de File Stream
import fs from "node:fs";
// Biblioteca de rutas
import path, { dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Creando la variable de rutas
const filename = fileURLToPath(import.meta.url);
const dirPath = dirname(filename);

/**
 * Helper para Handlebars que genera las etiquetas de Vite
 * EN DESARROLLO: Conecta al servidor de desarrollo Vite
 * EN PRODUCCION: Usa los compilados de Vite
 */
export const viteAssets = () => {
  // Obtener modo de ejecucion
  const isDev = process.env.NODE_ENV !== "production";

  // Rescatando la URL del servidor de desarrollo
  const codespaceHost =
    process.env.CODESPACE_NAME &&
    process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN
      ? `https://${process.env.CODESPACE_NAME}-5173.${process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`
      : "http://localhost:5173";
  const viteDevServer = process.env.VITE_DEV_SERVER || codespaceHost;

  // Si estamos en modo de desarrollo
  if (isDev) {
    // CORRECCIÓN: Apuntar a /src/main.js en lugar de /main.js
    return `
      <script type="module" src="${viteDevServer}/@vite/client"></script>
      <script type="module" src="${viteDevServer}/main.js"></script>
    `;
  }

  // En produccion leemos el manifest y generamos las etiquetas finales
  const manifestPath = path.join(
    dirPath,
    "..",
    "..",
    "dist",
    ".vite",
    "manifest.json",
  );

  // Si no existe el manifest
  if (!fs.existsSync(manifestPath)) {
    console.warn("Vite manifest not found. Run 'npm run build'");
    return "";
  }

  // Leyendo y parseando a JSON el archivo de manifiesto
  const manifestData = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));

  // CORRECCIÓN: Buscar la entrada de "src/main.js" (Vite 5 guarda la ruta completa en el manifest)
  const mainEntry = manifestData["src/main.js"] || manifestData["main.js"];

  // Guarda el main.js
  if (!mainEntry) {
    console.warn("Archivo main.js no esta disponible en el manifest de vite");
    return "";
  }

  let tags = "";
  // CSS files
  if (mainEntry.css) {
    mainEntry.css.forEach((cssFile) => {
      tags += `<link rel="stylesheet" href="/${cssFile}">\n`;
    });
  }

  // JS files
  tags += `<script type="module" src="/${mainEntry.file}" defer></script>`;
  return tags;
};

/* Funcion registradora de helper para Handlebars */
export const registerViteHelper = (hbs) => {
  hbs.registerHelper("viteAssets", () => new hbs.SafeString(viteAssets()));
};
