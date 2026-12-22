"use client";

// @ts-ignore — package ships without bundled types
import { Splide, SplideSlide, SplideTrack } from "@splidejs/react-splide";
import { motion } from "motion/react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import "@splidejs/react-splide/css";

import Lightbox from "./lightbox";

const spring = { type: "spring", stiffness: 320, damping: 30 } as const;

/**
 * Fixed-ratio screenshot frame so every project preview has the same height
 * (images are cropped with object-cover). The zoom dialog shows the full image.
 */
const Frame = ({
  image,
  onZoom,
  priority,
}: {
  image: string;
  onZoom: () => void;
  priority?: boolean;
}) => (
  <motion.button
    type="button"
    onClick={onZoom}
    initial="idle"
    animate="idle"
    whileHover="hover"
    whileTap={{ scale: 0.992 }}
    transition={spring}
    aria-label="Ampliar captura"
    className="group/frame relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border border-border outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
  >
    <Image
      src={image}
      alt="Captura del proyecto"
      fill
      priority={priority}
      sizes="(max-width: 768px) 100vw, 720px"
      className="object-cover"
    />

    {/* zoom affordance — revealed on hover only, never blurs the image */}
    <motion.span
      variants={{
        idle: { opacity: 0, y: 8, scale: 0.96 },
        hover: { opacity: 1, y: 0, scale: 1 },
      }}
      transition={spring}
      className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-xs font-mono text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md"
    >
      <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} />
      Ampliar
    </motion.span>
  </motion.button>
);

const SlideShow = ({ images }: { images: string[] }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const isOpen = selectedIndex !== null;
  const multiple = images.length > 1;
  const splideRef = useRef<any>(null);

  // Keyboard navigation for the carousel itself (when the zoom dialog is closed).
  useEffect(() => {
    if (!multiple || isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)
      )
        return;
      if (e.key === "ArrowRight") splideRef.current?.splide?.go(">");
      else if (e.key === "ArrowLeft") splideRef.current?.splide?.go("<");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [multiple, isOpen]);

  return (
    <>
      {multiple ? (
        <Splide
          ref={splideRef}
          className="portfolio-slider my-2"
          hasTrack={false}
          options={{
            type: "loop",
            autoplay: true,
            interval: 4500,
            speed: 600,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            perPage: 1,
            perMove: 1,
            pauseOnHover: true,
            pauseOnFocus: true,
            arrows: true,
            pagination: true,
            gap: "1rem",
          }}
        >
          <SplideTrack>
            {images.map((image, idx) => (
              <SplideSlide key={image}>
                <Frame
                  image={image}
                  priority={idx === 0}
                  onZoom={() => setSelectedIndex(idx)}
                />
              </SplideSlide>
            ))}
          </SplideTrack>

          <div className="splide__arrows">
            <button
              type="button"
              className="splide__arrow splide__arrow--prev"
              aria-label="Captura anterior"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              className="splide__arrow splide__arrow--next"
              aria-label="Captura siguiente"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>

          <ul className="splide__pagination" />
        </Splide>
      ) : (
        <div className="my-2">
          <Frame image={images[0]} priority onZoom={() => setSelectedIndex(0)} />
        </div>
      )}

      <Lightbox images={images} index={selectedIndex} onIndexChange={setSelectedIndex} />
    </>
  );
};

export default SlideShow;
