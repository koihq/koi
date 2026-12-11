import { useEffect, useRef, useState } from "react";
import type { Recording } from "./content";

/**
 * A screen recording of the job in the host's app. It loads nothing until it is near, plays once
 * when half of it is on screen, and holds its last frame. Under reduced motion it stays on the
 * poster, with the player's controls so it can still be watched on request. No sound to caption.
 */
export function HostRecording({ recording, label }: { recording: Recording; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const element = video.current;

    if (!element) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);

      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        observer.disconnect();
        element.play().catch(() => setStill(true));
      },
      { threshold: 0.5 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={video}
      aria-label={label}
      poster={recording.poster}
      preload="none"
      muted
      playsInline
      controls={still}
      className="site-recording"
    >
      {recording.webm && <source src={recording.webm} type="video/webm" />}
      <source src={recording.mp4} type="video/mp4" />
    </video>
  );
}
