import { useEffect, useRef, useState } from "react";

/** Keep a real image underneath the video, including when autoplay is unavailable. */
export function MotionMedia({
  src,
  mobileSrc,
  fallbackSrc,
  poster,
  alt,
  priority = false,
  className = "",
}: {
  src?: string | undefined;
  mobileSrc?: string;
  fallbackSrc?: string;
  poster: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = priority;
    let disposed = false;
    const syncPlayback = () => {
      if (disposed) return;
      if (document.hidden || motion.matches || !visible) {
        video.pause();
      } else {
        try {
          const attempt = video.play();
          // Some embedded/older browsers don't return a Promise from play().
          if (attempt && typeof attempt.catch === "function") {
            void attempt.catch(() => {
              // Autoplay rejection is normal; the poster remains available.
            });
          }
        } catch {
          // Playback APIs may be unavailable; keep the static poster.
        }
      }
    };
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              visible = entry?.isIntersecting ?? false;
              syncPlayback();
            },
            { threshold: 0.1 },
          );
    if (observer) observer.observe(video);
    else visible = true;
    syncPlayback();
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      disposed = true;
      observer?.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, [src, mobileSrc, fallbackSrc, priority]);

  return (
    <div className={`motion-media ${className}`}>
      <img
        className="motion-poster"
        src={poster}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
      />
      {src && !failed && (
        <>
          <video
            ref={videoRef}
            className={`motion-video ${ready ? "is-ready" : ""}`}
            src={mobileSrc || fallbackSrc ? undefined : src}
            poster={poster}
            muted
            autoPlay
            loop
            playsInline
            preload={priority ? "auto" : "metadata"}
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => {
              setReady(true);
            }}
            onPause={() => {
              setReady(false);
            }}
            onWaiting={() => setReady(false)}
            onStalled={() => setReady(false)}
            onEmptied={() => {
              setReady(false);
            }}
            onError={() => {
              setReady(false);
              setFailed(true);
            }}
          >
            {mobileSrc && (
              <source src={mobileSrc} media="(max-width: 700px)" type="video/mp4" />
            )}
            {(mobileSrc || fallbackSrc) && <source src={src} type="video/mp4" />}
            {fallbackSrc && <source src={fallbackSrc} type="video/mp4" />}
          </video>
        </>
      )}
    </div>
  );
}
