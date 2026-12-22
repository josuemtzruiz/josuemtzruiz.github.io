"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  MouseEvent as ReactMouseEvent,
  SyntheticEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

const stop = (e: SyntheticEvent) => e.stopPropagation();

const NAV_BUTTON =
  "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 backdrop-blur-md transition-transform hover:scale-105 active:scale-95";

/**
 * Full-screen image viewer: pinch, double tap or mouse wheel to zoom, drag to
 * pan. Tapping outside the image closes it.
 */
const Lightbox = ({
  images,
  index,
  onIndexChange,
  alt = "Captura del proyecto",
}: {
  images: string[];
  /** Image being shown, or null when closed. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
  alt?: string;
}) => {
  const isOpen = index !== null;
  const multiple = images.length > 1;
  const [zoomed, setZoomed] = useState(false);
  const pressedAt = useRef<{ x: number; y: number } | null>(null);

  const step = (dir: number) => {
    if (index === null) return;
    setZoomed(false);
    onIndexChange((index + dir + images.length) % images.length);
  };

  const close = () => {
    setZoomed(false);
    onIndexChange(null);
  };

  useEffect(() => {
    if (!isOpen || !multiple) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // A tap on the empty area closes; the end of a drag or pinch does not.
  const onBackdropClick = (e: ReactMouseEvent) => {
    const start = pressedAt.current;
    const moved = start
      ? Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8
      : false;
    if (!zoomed && !moved && (e.target as HTMLElement).tagName !== "IMG") close();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <DialogContent
        // React events bubble through portals: without this, dragging here
        // would also drag (and close) the project drawer underneath.
        onPointerMove={stop}
        onPointerUp={stop}
        onPointerDown={(e) => {
          e.stopPropagation();
          pressedAt.current = { x: e.clientX, y: e.clientY };
        }}
        data-lenis-prevent
        className="block h-[100dvh] w-screen max-w-none border-none bg-transparent p-0 shadow-none [&>button]:right-3 [&>button]:top-3 [&>button]:z-10 [&>button]:rounded-full [&>button]:border [&>button]:border-white/15 [&>button]:bg-black/60 [&>button]:p-2.5 [&>button]:text-white/90 [&>button]:opacity-100"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{alt}</DialogTitle>
          <DialogDescription>
            Pellizca o toca dos veces para acercar.
          </DialogDescription>
        </DialogHeader>

        {isOpen && (
          <div
            className="absolute inset-0 touch-none"
            data-vaul-no-drag
            onClick={onBackdropClick}
          >
            <TransformWrapper
              key={index}
              minScale={1}
              maxScale={6}
              centerOnInit
              doubleClick={{ mode: "toggle", step: 1.2 }}
              panning={{ disabled: !zoomed }}
              onTransform={(_ref, state) => setZoomed(state.scale > 1.01)}
            >
              <TransformComponent
                wrapperStyle={{ width: "100%", height: "100%" }}
                contentStyle={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  src={images[index]}
                  alt={alt}
                  width={1920}
                  height={1200}
                  draggable={false}
                  className="h-auto max-h-[88dvh] w-auto max-w-[96vw] rounded-xl shadow-2xl ring-1 ring-white/10"
                />
              </TransformComponent>
            </TransformWrapper>
          </div>
        )}

        {/* Wrapped so the close-button styles above do not reach these buttons. */}
        {multiple && !zoomed && (
          <div className="contents">
            <button
              type="button"
              aria-label="Imagen anterior"
              onClick={() => step(-1)}
              className={`${NAV_BUTTON} left-2 sm:left-4`}
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label="Imagen siguiente"
              onClick={() => step(1)}
              className={`${NAV_BUTTON} right-2 sm:right-4`}
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
            </button>
            <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-xs text-white/90 backdrop-blur-md">
              {(index ?? 0) + 1} / {images.length}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default Lightbox;
