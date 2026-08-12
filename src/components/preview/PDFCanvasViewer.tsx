// src/components/preview/PDFCanvasViewer.tsx
// Hiển thị bản xem trước PDF bằng cách render từng trang lên <canvas> (dùng pdfjs-dist).
// Giải pháp này hoạt động ổn định trên MỌI thiết bị (kể cả mobile), nơi iframe
// PDF mặc định của trình duyệt/OS có thể không hỗ trợ (khung trắng/trống).
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { getDocument, GlobalWorkerOptions, type PDFDocumentProxy, type PDFPageProxy } from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

if (!GlobalWorkerOptions.workerSrc) {
  GlobalWorkerOptions.workerSrc = workerUrl;
}

// Độ phân giải nội tại canvas (>= 1 cho chữ sắc nét).
const RENDER_SCALE = 1.5;

interface PDFCanvasViewerProps {
  /** Object URL của PDF blob. */
  url: string;
  /** Zoom hiển thị (1 = 100%, 1.5 = 150%, 0.5 = 50%). */
  zoom: number;
}

export const PDFCanvasViewer: React.FC<PDFCanvasViewerProps> = ({ url, zoom }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidthPx, setContainerWidthPx] = useState(0);
  const pdfRef = useRef<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [error, setError] = useState<string | null>(null);
  // Buộc re-render để cập nhật chiều cao canvas sau khi mỗi trang render xong.
  const [, setTick] = useState(0);
  // Lưu tỉ lệ cao/rộng + kích thước nội tại của từng trang đã render.
  const pageInfoRef = useRef<Record<number, { ratio: number; w: number; h: number }>>({});

  // Đo chiều rộng khung chứa (re-compute khi resize).
  useEffect(() => {
    function compute() {
      const el = containerRef.current;
      if (!el) return;
      const w = el.clientWidth;
      setContainerWidthPx((prev) => (prev === w ? prev : w));
    }
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, []);

  // Tải PDF blob; hủy document cũ khi đổi URL để tránh rò rỉ bộ nhớ.
  useEffect(() => {
    let cancelled = false;
    let pdfDoc: PDFDocumentProxy | null = null;

    async function load() {
      try {
        setError(null);
        pageInfoRef.current = {};
        const resp = await fetch(url);
        if (!resp.ok) throw new Error('Không tải được PDF');
        const ab = await resp.arrayBuffer();
        const loadingTask = getDocument({ data: ab });
        pdfDoc = await loadingTask.promise;
        if (cancelled) {
          loadingTask.destroy().catch(() => {});
          return;
        }
        pdfRef.current = pdfDoc;
        setNumPages(pdfDoc.numPages);
        setTick((t) => t + 1);
      } catch (e) {
        console.error('PDF render error:', e);
        setError('Không thể render PDF trên thiết bị này.');
      }
    }

    load();
    return () => {
      cancelled = true;
      if (pdfRef.current) {
        // Hủy document qua loadingTask (API pdfjs v6; chỉ sau khi tải xong).
        pdfRef.current.loadingTask.destroy().catch(() => {});
        pdfRef.current = null;
      }
    };
  }, [url]);

  const renderPage = useCallback(async (page: PDFPageProxy, pageIndex: number) => {
    const canvas = containerRef.current?.querySelector<HTMLCanvasElement>(`[data-page="${pageIndex}"]`);
    if (!canvas) return;
    const viewport = page.getViewport({ scale: RENDER_SCALE });
    pageInfoRef.current[pageIndex] = {
      ratio: viewport.height / viewport.width,
      w: Math.floor(viewport.width),
      h: Math.floor(viewport.height),
    };
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    // pdfjs v6 tự lấy 2D context từ tham số canvas.
    await page.render({ canvas, viewport }).promise;
    setTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (!numPages || !pdfRef.current) return;
    let cancelled = false;
    (async () => {
      for (let i = 1; i <= numPages; i++) {
        if (cancelled) return;
        const page = await pdfRef.current!.getPage(i);
        if (cancelled) return;
        await renderPage(page, i);
        page.cleanup();
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [numPages, renderPage]);

  if (error) {
    return <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>{error}</div>;
  }

  // Chiều rộng hiển thị tổng (px) = khung chứa * zoom → scroll ngang khi zoom > 100%.
  const layoutWidthPx = containerWidthPx > 0 ? containerWidthPx * zoom : 0;

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        minHeight: 400,
        overflow: 'auto',
        background: '#eceef1',
      }}
    >
      {layoutWidthPx === 0 ? null : (
        <div
          style={{
            width: layoutWidthPx,
            margin: '0 auto',
            padding: '12px 0',
            boxSizing: 'border-box',
          }}
        >
          {Array.from({ length: numPages }, (_, i) => i + 1).map((p) => {
            const info = pageInfoRef.current[p];
            // Chiều cao hiển thị giữ nguyên tỉ lệ khung hình + zoom.
            const heightPx = info ? (layoutWidthPx / info.w) * info.h : layoutWidthPx * 1.414;
            return (
              <div
                key={p}
                style={{
                  width: '100%',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
                  borderRadius: 4,
                  overflow: 'hidden',
                  background: '#fff',
                  marginBottom: 12,
                }}
              >
                <canvas data-page={p} style={{ display: 'block', width: '100%', height: `${heightPx}px` }} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PDFCanvasViewer;
