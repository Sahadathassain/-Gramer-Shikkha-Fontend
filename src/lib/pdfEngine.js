import engineUrl from "pdfjs-dist/legacy/build/pdf.min.mjs?url";
import workerUrl from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";

/** Keeps the PDF reader on the device, so that a downloaded PDF can be opened offline. */
export async function cachePdfEngine() {
  if (!("caches" in globalThis)) return;
  const cache = await caches.open("pdf-engine");
  for (const url of [engineUrl, workerUrl]) if (!(await cache.match(url))) await cache.add(url);
}
export async function loadPdfEngine() {
  const engine = await import(/* @vite-ignore */ engineUrl);
  engine.GlobalWorkerOptions.workerSrc = workerUrl;
  return engine;
}
