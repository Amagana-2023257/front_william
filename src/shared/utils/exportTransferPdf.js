// src/shared/utils/exportTransferPdf.js
import { saveAs } from "file-saver";
// 👇 usa la build de navegador de mammoth
import mammoth from "mammoth/mammoth.browser";

const escRx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const replaceTokens = (html, vars = {}) => {
  let out = html || "";
  for (const [k, v] of Object.entries(vars)) {
    const rx = new RegExp(`-${escRx(k)}-`, "g"); // tokens tipo -NOMBRE-
    out = out.replace(rx, v == null ? "" : String(v));
  }
  return out;
};

const waitImages = (root) =>
  Promise.all(
    Array.from(root.querySelectorAll("img")).map(
      (img) =>
        new Promise((res) => {
          if (img.complete) return res();
          img.onload = img.onerror = () => res();
        })
    )
  );

const ensureHtml2pdf = async () => {
  if (window.html2pdf) return window.html2pdf;
  const mod = await import("html2pdf.js");
  return mod.default || window.html2pdf;
};

const looksLikeZip = (ab) => {
  const b = new Uint8Array(ab);
  return b.length > 2 && b[0] === 0x50 && b[1] === 0x4b; // 'PK'
};

export async function downloadTransferPdfFromTemplate({
  // ⚠️ Pasa acá el *href* resuelto por Vite (ver paso 3)
  templateUrl,
  variables = {},
  pdfFileName = "documento.pdf",
}) {
  // 1) Descargar el DOCX (como binario)
  const resp = await fetch(templateUrl, { cache: "no-store" });
  if (!resp.ok) {
    throw new Error(`No se pudo cargar la plantilla (${resp.status} ${resp.statusText})`);
  }
  const ab = await resp.arrayBuffer();

  // Comprobación temprana: ¿es zip real?
  if (!looksLikeZip(ab)) {
    // Intenta leer como texto para diagnosticar (p. ej., 404 en HTML)
    let txt = "";
    try {
      txt = await (await fetch(templateUrl, { cache: "no-store" })).text();
    } catch {}
    console.error(
      "[Plantilla inválida] El archivo no parece .docx (ZIP). Primeros 200 chars si es texto:",
      txt?.slice?.(0, 200)
    );
    throw new Error("La plantilla descargada no es un .docx válido (¿ruta incorrecta?).");
  }

  // 2) DOCX -> HTML (con imágenes inline)
  const { value: html } = await mammoth.convertToHtml(
    { arrayBuffer: ab },
    {
      styleMap: [
        "p[style-name='Title'] => h1:fresh",
        "p[style-name='Heading 1'] => h2:fresh",
        "p[style-name='Heading 2'] => h3:fresh",
      ],
      convertImage: mammoth.images.inline((element) => element.read("base64").then((imageBuffer) => ({
        src: `data:${element.contentType};base64,${imageBuffer}`,
      }))),
    }
  );

  // 3) Reemplazar tokens tipo -NOMBRE-
  const htmlWithVars = replaceTokens(html, variables);

  // 4) Montar y esperar assets
  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.left = "-10000px";
  container.style.top = "0";
  container.style.width = "794px"; // aprox A4 en 96dpi
  container.style.background = "#fff";
  container.innerHTML = `
    <div id="docx-render" style="padding:24px; color:#111; font-family:Arial,Helvetica,sans-serif; font-size:12pt; line-height:1.4">
      ${htmlWithVars}
    </div>
  `;
  document.body.appendChild(container);

  try {
    await waitImages(container);
    const html2pdf = await ensureHtml2pdf();

    await html2pdf()
      .from(container.querySelector("#docx-render"))
      .set({
        filename: pdfFileName.endsWith(".pdf") ? pdfFileName : `${pdfFileName}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        margin: 10,
      })
      .save();
  } catch (e) {
    // Fallback: entrega el DOCX si algo falla
    const blob = new Blob([ab], {
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });
    saveAs(blob, (pdfFileName.replace(/\.pdf$/i, "") || "documento") + ".docx");
    throw e;
  } finally {
    document.body.removeChild(container);
  }
}
