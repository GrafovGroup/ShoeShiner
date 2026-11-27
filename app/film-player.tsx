"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./product-media.module.css";

type FilmProps = {
  name: string;
  title: string;
  descriptionId: string;
  width: number;
  height: number;
};

export function Film({ name, title, descriptionId, width, height }: FilmProps) {
  const file = `/resources/${name}`;
  const videoRef = useRef<HTMLVideoElement>(null);
  const requestRef = useRef<AbortController | null>(null);
  const objectUrl = useRef<string | null>(null);
  const [state, setState] = useState<"native" | "idle" | "loading" | "ready">("native");

  useEffect(() => {
    setState("idle");
    return () => {
      requestRef.current?.abort();
      if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    };
  }, []);

  async function playFilm() {
    const video = videoRef.current;
    if (!video || requestRef.current) return;
    const request = new AbortController();
    requestRef.current = request;
    setState("loading");
    try {
      // The static host returns complete MP4s. A local blob gives native controls a seekable source.
      const response = await fetch(file + ".mp4", { signal: request.signal });
      if (!response.ok) throw new Error("Video unavailable");
      const blob = await response.blob();
      if (request.signal.aborted) return;
      objectUrl.current = URL.createObjectURL(blob);
      video.src = objectUrl.current;
    } catch {
      if (request.signal.aborted) return;
      // Keep the original URL available for native playback if fetching the blob fails.
    }
    video.controls = true;
    setState("ready");
    video.focus({ preventScroll: true });
    await video.play().catch(() => { /* Native play remains available. */ });
  }

  const showButton = state === "idle" || state === "loading";
  return (
    <div className={styles.player} aria-busy={state === "loading"}>
      <video
        ref={videoRef} controls={!showButton} playsInline muted preload="none"
        poster={file + ".webp"} src={file + ".mp4"}
        aria-label={title} aria-describedby={descriptionId}
        width={width} height={height} tabIndex={showButton ? -1 : 0}
      >
        <a href={file + ".mp4"}>Open the video</a>
      </video>
      {showButton && (
        <button type="button" className={styles.playButton} onClick={playFilm}
          aria-label={state === "loading" ? "Loading video" : `Play ${title}`}
          aria-disabled={state === "loading"}>
          {state === "loading" ? <span className={styles.loadingText}>Loading…</span> : <span className={styles.playIcon} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
