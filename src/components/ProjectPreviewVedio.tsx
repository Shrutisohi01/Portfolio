import { useEffect, useRef } from "react";

function ProjectPreviewVideo({ src, poster }: { src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

 useEffect(() => {
  const video = videoRef.current;
  if (!video) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return; // satisfies TS, and is a safe no-op in the rare case it's empty

      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    },
    { threshold: 0.25 }
  );

  observer.observe(video);

  return () => observer.disconnect();
}, []);

  return (
    <video
      ref={videoRef}
      className="h-full w-full object-cover"
      src={src}
      poster={poster}
      loop
      muted
      playsInline
      preload="metadata"
      // note: no `autoPlay` attribute anymore — the observer controls play/pause now
    />
  );
}

export default ProjectPreviewVideo;