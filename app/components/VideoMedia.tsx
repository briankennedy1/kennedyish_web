/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import type { Video } from "../../lib/videos";

export function Player({ title, image, youtubeId }: Pick<Video, "title" | "image" | "youtubeId">) {
  const [playing, setPlaying] = useState(false);
  const poster = <img src={image} alt="" fetchPriority="high" />;
  return (
    <div className="screen">
      {!youtubeId ? poster : playing ? (
        <iframe
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <a
          href={`https://www.youtube.com/watch?v=${youtubeId}`}
          aria-label={`Play ${title}`}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            setPlaying(true);
          }}
        >
          {poster}
          <span aria-hidden="true">
            <svg viewBox="0 0 26 30" fill="currentColor"><path d="M2 1 26 15 2 29z" /></svg>
          </span>
        </a>
      )}
    </div>
  );
}

export function ProductImage({ src, tilt }: { src: string; tilt?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <div className="part-art">
      <img className={tilt ? "tilted" : undefined} src={src} alt="" loading="lazy" onError={() => setFailed(true)} />
    </div>
  );
}
