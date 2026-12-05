"use client";

import { useState } from "react";

type Img = { src: string; alt: string };

/**
 * Professional headshot that turns into the illustrated portrait on hover (mouse) or tap/Enter
 * (touch, keyboard). The button carries one accessible name (the visible image's description plus
 * the action); the images themselves are decorative inside it. Crossfade, instant with reduced motion.
 */
export function PortraitSwap({ photo, illustration }: { photo: Img; illustration: Img }) {
  const [flipped, setFlipped] = useState(false);
  const [hover, setHover] = useState(false);
  const showIllustration = flipped || hover;

  return (
    <figure className="mx-auto w-full max-w-sm lg:mx-0">
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={`${showIllustration ? illustration.alt : photo.alt}. ${
          flipped ? "Show the photo" : "Show the illustrated version"
        }`}
        onClick={() => setFlipped((f) => !f)}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
        className="ink-card group relative block w-full overflow-hidden p-2.5 text-left lg:rotate-2"
      >
        <span className="relative block aspect-square overflow-hidden rounded-[1.1rem] bg-[#f4f2ee]">
          {/* Static export with unoptimised images, so plain <img> elements. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.src}
            alt=""
            width={1000}
            height={1000}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-calm motion-reduce:transition-none ${
              showIllustration ? "opacity-0" : "opacity-100"
            }`}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={illustration.src}
            alt=""
            width={1000}
            height={1000}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-calm motion-reduce:transition-none ${
              showIllustration ? "opacity-100" : "opacity-0"
            }`}
          />
        </span>
        <span aria-hidden="true" className="pill absolute right-5 bottom-5 bg-amber">
          <span className="hidden md:inline">{showIllustration ? "Illustrated" : "Hover me"}</span>
          <span className="md:hidden">{flipped ? "Tap for photo" : "Tap me"}</span>
        </span>
      </button>
    </figure>
  );
}
