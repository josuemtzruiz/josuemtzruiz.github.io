"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import Lightbox from "./lightbox";

/** Blog image that opens in the zoomable viewer when tapped. */
const BlogImage = ({
  src,
  alt = "",
  className,
  priority = false,
}: {
  src: string;
  alt?: string;
  className?: string;
  /** Load right away: for the image at the top of the page. */
  priority?: boolean;
}) => {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => setIndex(0)}
        aria-label={alt ? `Ampliar imagen: ${alt}` : "Ampliar imagen"}
        className="block w-full cursor-zoom-in"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className={cn("block w-full border border-border", className)}
        />
      </button>
      <Lightbox images={[src]} index={index} onIndexChange={setIndex} alt={alt || "Imagen de la publicación"} />
    </>
  );
};

export default BlogImage;
