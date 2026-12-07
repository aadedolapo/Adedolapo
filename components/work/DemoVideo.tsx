"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/site";
import { usePlayback } from "./usePlayback";
import { PlayToggle } from "./PlayToggle";

export type Demo = {
  /** Paths under public/, without the base path. */
  src: string;
  poster: string;
  /** What the recording shows, for screen readers. */
  alt: string;
  /** Tag on the media. Defaults to "App demo". */
  label?: string;
  /** Honest one-line caption under the media on the case study page. */
  caption: string;
};

/** A short, silent, looping screen recording (MP4, not GIF: a fraction of the size). */
export function DemoVideo({ demo, mode }: { demo: Demo; mode: "hover" | "auto" }) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { playing, toggle, resetKey } = usePlayback(wrap, mode);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing) void v.play().catch(() => {});
    else v.pause();
  }, [playing]);

  useEffect(() => {
    if (video.current && resetKey > 0) video.current.currentTime = 0;
  }, [resetKey]);

  const label = demo.label ?? "App demo";

  return (
    <div ref={wrap} className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#6b6fd6]">
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-cover"
        poster={asset(demo.poster)}
        muted
        loop
        playsInline
        preload="none"
        aria-label={demo.alt}
      >
        <source src={asset(demo.src)} type="video/mp4" />
      </video>
      <span className="absolute bottom-2.5 left-2.5 rounded-full border-[1.5px] border-ink bg-card px-2.5 py-1 font-mono text-[0.6875rem] leading-none text-ink">
        {mode === "hover" && !playing ? (
          <>
            <span className="hidden [@media(hover:hover)]:inline">▶ Hover to play</span>
            <span className="[@media(hover:hover)]:hidden">{label}</span>
          </>
        ) : (
          label
        )}
      </span>
      <PlayToggle playing={playing} onToggle={toggle} what="demo video" />
    </div>
  );
}
