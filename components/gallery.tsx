import Image from 'next/image';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import type { Screenshot } from '@/content/types';

export function Gallery({ images }: { images: Screenshot[] }) {
  const controls = (
    <div className="gallery-controls flex items-center gap-2">
      <button className="icon-button" aria-label="Previous screenshot" data-step="-1"><ArrowLeft /></button>
      <span><span data-index>1</span> / {images.length}</span>
      <button className="icon-button" aria-label="Next screenshot" data-step="1"><ArrowRight /></button>
    </div>
  );
  return (
    <figure className="gallery">
      <button aria-label="Enlarge screenshot" className="gallery-preview">
        {images.map((image, i) => (
          <Image key={image.src} hidden={i !== 0} src={`/work/${image.src}.webp`} alt={image.caption}
            width={1800} height={1125} sizes="(min-width: 1124px) 998px, calc(89vw - 2px)"
            loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'low'} />
        ))}
        <Expand size={36} />
      </button>
      <figcaption className="flex items-center justify-between gap-3"><span aria-live="polite">{images[0].caption}</span>{controls}</figcaption>
      <dialog aria-label="Project screenshots">
        <div className="flex justify-between items-center gap-3">
          {controls}<button className="icon-button" aria-label="Close screenshots" data-close><X /></button>
        </div>
        <div className="full-screen-capture" role="region" aria-label="Zoomed screenshot" tabIndex={0}>
          {images.map((image, i) => (
            <Image key={image.src} hidden={i !== 0} src={`/work/${image.src}.webp`} alt={image.caption}
              width={1800} height={1125} loading="lazy" unoptimized />
          ))}
        </div>
        <p aria-live="polite">{images[0].caption}</p>
      </dialog>
    </figure>
  );
}
