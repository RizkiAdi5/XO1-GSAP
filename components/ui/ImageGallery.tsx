"use client";

import { useRef } from "react";

// Native scroll-snap carousel: swipeable on touch for free, no JS drag
// logic needed. Arrow buttons just nudge the scroll position by one
// viewport-width card.
export default function ImageGallery({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * trackRef.current.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="relative mt-6">
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((img) => (
          <picture key={img.src} className="block w-full shrink-0 snap-start">
            <img src={img.src} alt={img.alt} className="w-full rounded-card border border-line" />
          </picture>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-ink shadow-md"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next image"
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-ink shadow-md"
          >
            →
          </button>
        </>
      )}
    </div>
  );
}
