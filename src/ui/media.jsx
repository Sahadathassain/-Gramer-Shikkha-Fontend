import { useEffect, useRef, useState } from "react";
import { API_URL, request } from "../lib/api.js";
import { storedFile } from "../lib/downloads.js";
import { bn } from "../lib/format.js";
import { loadPdfEngine } from "../lib/pdfEngine.js";
import { Note, Spinner } from "./kit.jsx";

/** Opens from the device when stored, otherwise from the server. */
export function useFile(file, { stored, stream }) {
  const [state, setState] = useState({ loading: true });
  useEffect(() => {
    let url;
    let active = true;
    const controller = new AbortController();
    (async () => {
      setState({ loading: true });
      try {
        let blob = stored ? await storedFile(file) : null;
        // Public audio and video play while loading; anything else needs the login token.
        if (!blob && stream) return active && setState({ url: `${API_URL}/api/files/${file.fileId}` });
        blob ??= await (await request(`/api/files/${file.fileId}`, { signal: controller.signal })).blob();
        if (!active) return;
        url = URL.createObjectURL(blob);
        setState({ url, blob });
      } catch (error) {
        if (active) setState({ error });
      }
    })();
    return () => {
      active = false;
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [file.fileId, stored, stream]); // eslint-disable-line react-hooks/exhaustive-deps
  return state;
}

export function MediaPlayer({ file, stored, stream, start = 0, onProgress }) {
  const { url, loading, error } = useFile(file, { stored, stream });
  if (loading) return <Spinner />;
  if (error) return <Note tone="error">ফাইলটি খোলা গেল না। ইন্টারনেট সংযোগ দেখুন।</Note>;
  const Tag = file.kind === "video" ? "video" : "audio";
  return (
    <Tag
      controls playsInline preload="metadata" src={url} className="w-full rounded-lg"
      onLoadedMetadata={(e) => { if (start > 0 && start < e.target.duration - 5) e.target.currentTime = start; }}
      onTimeUpdate={(e) => e.target.duration && onProgress?.((e.target.currentTime / e.target.duration) * 100, e.target.currentTime)}
      onEnded={() => onProgress?.(100, 0)}
    />
  );
}

/** Draws one page at a time, which keeps memory low on inexpensive phones. */
export function PdfViewer({ file, stored, start = 1, onProgress }) {
  const { blob, error } = useFile(file, { stored });
  const [pdf, setPdf] = useState(null);
  const [page, setPage] = useState(Math.max(1, Math.round(start)));
  const [zoom, setZoom] = useState(1);
  const [failed, setFailed] = useState(false);
  const canvas = useRef(null);
  const box = useRef(null);

  useEffect(() => {
    if (!blob) return;
    let task;
    let active = true;
    (async () => {
      const engine = await loadPdfEngine();
      task = engine.getDocument({ data: await blob.arrayBuffer(), isEvalSupported: false });
      const doc = await task.promise;
      if (!active) return;
      setPage((p) => Math.min(p, doc.numPages));
      setPdf(doc);
    })().catch(() => active && setFailed(true));
    return () => { active = false; task?.destroy(); };
  }, [blob]);

  useEffect(() => {
    if (!pdf) return;
    let render;
    let active = true;
    (async () => {
      const sheet = await pdf.getPage(page);
      if (!active) return;
      const base = sheet.getViewport({ scale: 1 });
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = box.current.clientWidth * zoom;
      const viewport = sheet.getViewport({ scale: (width / base.width) * ratio });
      const c = canvas.current;
      c.width = viewport.width;
      c.height = viewport.height;
      c.style.width = `${width}px`;
      render = sheet.render({ canvas: c, canvasContext: c.getContext("2d"), viewport });
      await render.promise;
      onProgress?.((page / pdf.numPages) * 100, page);
    })().catch((e) => { if (active && e.name !== "RenderingCancelledException") setFailed(true); });
    return () => { active = false; render?.cancel(); };
  }, [pdf, page, zoom]); // eslint-disable-line react-hooks/exhaustive-deps

  if (error || failed) return <Note tone="error">পিডিএফ খোলা গেল না। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।</Note>;
  return (
    <div>
      {!pdf && <Spinner label="পিডিএফ খুলছে…" />}
      <div ref={box} className="overflow-auto rounded-lg border border-line bg-white"><canvas ref={canvas} role="img" aria-label={`পৃষ্ঠা ${bn(page)}`} /></div>
      {pdf && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          <button type="button" className="btn btn-line btn-small" disabled={page <= 1} onClick={() => setPage(page - 1)}>আগের পৃষ্ঠা</button>
          <span aria-live="polite" data-testid="pdf-page">{bn(page)} / {bn(pdf.numPages)}</span>
          <button type="button" className="btn btn-small" disabled={page >= pdf.numPages} onClick={() => setPage(page + 1)}>পরের পৃষ্ঠা</button>
          <button type="button" className="btn btn-line btn-small" onClick={() => setZoom(zoom === 1 ? 1.75 : 1)}>{zoom === 1 ? "বড় করুন" : "ছোট করুন"}</button>
        </div>
      )}
    </div>
  );
}

export function Attachment({ file }) {
  const { url, loading, error } = useFile(file, {});
  if (loading) return <p className="text-sm text-soft">ফাইল আসছে…</p>;
  if (error) return <p className="text-sm text-margin">ফাইলটি দেখা যাচ্ছে না।</p>;
  if (file.kind === "image") return <a href={url} target="_blank" rel="noreferrer"><img src={url} alt="সংযুক্ত ছবি" className="max-h-72 rounded-lg border border-line" /></a>;
  if (file.kind === "audio") return <audio controls src={url} className="w-full" />;
  return <a className="link" href={url} target="_blank" rel="noreferrer">পিডিএফ দেখুন</a>;
}
