'use client';

import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// Galeria do produto: troca de foto, zoom ao passar o mouse e tela cheia ao clicar.
export function Gallery({ images, alt, code }: { images: string[]; alt: string; code: string }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [full, setFull] = useState(false);
  const n = images.length;
  const go = useCallback((d: number) => setI((k) => (k + d + n) % n), [n]);

  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFull(false);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [full, go]);

  return (
    <div className="gallery in1">
      <div
        className={`card detail-media ph zoomable${zoom ? ' zooming' : ''}`}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseLeave={() => setZoom(null)}
        onClick={() => setFull(true)}
        role="button"
        tabIndex={0}
        aria-label="Ver foto em tela cheia"
        onKeyDown={(e) => { if (e.key === 'Enter') setFull(true); }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={images[i]} src={images[i]} alt={alt} width={1000} height={1250} style={zoom ? { transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
        <span className="code mono">{code}</span>
        {n > 1 && <span className="gcount mono">{i + 1}/{n}</span>}
        <span className="zoomhint mono">Passe o mouse para ampliar · clique para tela cheia</span>
      </div>
      {n > 1 && (
        <div className="thumbs" role="tablist" aria-label="Fotos">
          {images.map((src, k) => (
            <button key={src} type="button" role="tab" aria-selected={k === i} aria-label={`Foto ${k + 1}`} className={`thumb${k === i ? ' on' : ''}`} onClick={() => setI(k)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" width={160} height={200} loading="lazy" />
            </button>
          ))}
        </div>
      )}
      {full && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setFull(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[i]} alt={alt} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="lb-close mono" aria-label="Fechar" onClick={() => setFull(false)}>Fechar ✕</button>
          {n > 1 && (
            <>
              <button type="button" className="lb-nav prev" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
              <button type="button" className="lb-nav next" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
              <span className="lb-count mono">{i + 1}/{n}</span>
            </>
          )}
        </div>,
        document.body,
      )}
    </div>
  );
}
