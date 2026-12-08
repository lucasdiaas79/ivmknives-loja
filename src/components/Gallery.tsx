'use client';

import { useState } from 'react';

export function Gallery({ images, alt, code }: { images: string[]; alt: string; code: string }) {
  const [i, setI] = useState(0);
  return (
    <div className="gallery in1">
      <div className="card detail-media ph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={images[i]} src={images[i]} alt={alt} width={800} height={1000} />
        <span className="code mono">{code}</span>
        {images.length > 1 && <span className="gcount mono">{i + 1}/{images.length}</span>}
      </div>
      {images.length > 1 && (
        <div className="thumbs" role="tablist" aria-label="Fotos">
          {images.map((src, k) => (
            <button key={src} type="button" role="tab" aria-selected={k === i} aria-label={`Foto ${k + 1}`} className={`thumb${k === i ? ' on' : ''}`} onClick={() => setI(k)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" width={160} height={200} loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
