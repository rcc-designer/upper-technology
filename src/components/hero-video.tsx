"use client";

import { useEffect, useRef, useState } from "react";

type NetworkInformation = { saveData?: boolean };

export function HeroVideo({ play, pause }: { play: string; pause: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const userChoice = useRef<boolean | null>(null);

  function start(video: HTMLVideoElement) {
    if (!video.getAttribute("src")) {
      video.src = window.matchMedia("(max-width: 767px)").matches
        ? "/upper-hero-mobile.mp4"
        : "/upper-hero.mp4";
    }
    video.play().catch(() => setPlaying(false));
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: NetworkInformation }
    ).connection;
    let inView = false;

    function sync() {
      if (!video) return;
      const enabled =
        userChoice.current ?? (!reduced.matches && !connection?.saveData);
      if (enabled && inView && !document.hidden) start(video);
      else video.pause();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0.12 },
    );

    function onPreferenceChange() {
      userChoice.current = null;
      sync();
    }

    observer.observe(video);
    reduced.addEventListener("change", onPreferenceChange);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", onPreferenceChange);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        className="hero-video"
        data-loaded={loaded && !failed}
        aria-hidden="true"
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="none"
        onPlaying={() => {
          setLoaded(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onError={() => {
          setFailed(true);
          setPlaying(false);
        }}
      />
      <button
        type="button"
        className="hero-video-toggle"
        hidden={failed}
        onClick={() => {
          const video = videoRef.current;
          if (!video) return;
          userChoice.current = video.paused;
          if (video.paused) start(video);
          else video.pause();
        }}
      >
        <span
          className="hero-video-symbol"
          data-playing={playing}
          aria-hidden="true"
        />
        {playing ? pause : play}
      </button>
    </>
  );
}
