import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Keep a real image underneath the video, including when autoplay is unavailable. */
export function MotionMedia({
  src,
  mobileSrc,
  poster,
  alt,
  priority = false,
  className = "",
}: {
  src?: string | undefined;
  mobileSrc?: string;
  poster: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = priority;
    let disposed = false;
    const syncPlayback = () => {
      if (disposed) return;
      if (document.hidden || motion.matches || !visible || userPaused.current) {
        video.pause();
      } else {
        void video.play().catch(() => {
          // Autoplay rejection is normal on some devices. The poster stays visible.
        });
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
  }, [src, mobileSrc, priority]);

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
            src={mobileSrc ? undefined : src}
            poster={poster}
            muted
            loop
            playsInline
            preload={priority ? "auto" : "metadata"}
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => {
              setReady(true);
              setPlaying(true);
            }}
            onPause={() => {
              setPlaying(false);
              setReady(false);
            }}
            onWaiting={() => setReady(false)}
            onStalled={() => setReady(false)}
            onEmptied={() => {
              setReady(false);
              setPlaying(false);
            }}
            onError={() => {
              setReady(false);
              setPlaying(false);
              setFailed(true);
            }}
          >
            {mobileSrc && (
              <>
                <source src={mobileSrc} media="(max-width: 700px)" type="video/mp4" />
                <source src={src} type="video/mp4" />
              </>
            )}
          </video>
          <button
            type="button"
            className="motion-toggle"
            aria-label={`${playing ? "Pausar" : "Reproduzir"} vídeo: ${alt}`}
            onClick={() => {
              const video = videoRef.current;
              if (!video) return;
              if (!video.paused) {
                userPaused.current = true;
                video.pause();
              } else {
                userPaused.current = false;
                void video.play().catch(() => {
                  setReady(false);
                  setPlaying(false);
                });
              }
            }}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
        </>
      )}
    </div>
  );
}
