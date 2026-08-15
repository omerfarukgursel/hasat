"use client";

import { useEffect, useRef } from "react";

export default function HeroSection() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const readyRef = useRef(false);
  const seekingRef = useRef(false);
  const pendingTimeRef = useRef<number | null>(null);
  const lastDrawnTimeRef = useRef(-1);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!video || !canvas || !wrapper) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // --- Draw current video frame to canvas ---
    const drawFrame = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      // Cover fit calculation
      const videoAspect = video.videoWidth / video.videoHeight;
      const canvasAspect = w / h;
      let drawW: number, drawH: number, drawX: number, drawY: number;

      if (canvasAspect > videoAspect) {
        drawW = w;
        drawH = w / videoAspect;
        drawX = 0;
        drawY = (h - drawH) / 2;
      } else {
        drawH = h;
        drawW = h * videoAspect;
        drawX = (w - drawW) / 2;
        drawY = 0;
      }

      ctx.drawImage(video, drawX, drawY, drawW, drawH);
      lastDrawnTimeRef.current = video.currentTime;
    };

    // --- Canvas sizing ---
    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (readyRef.current) {
        drawFrame();
      }
    };
    resizeCanvas();


    // --- Seek to a specific time ---
    const seekTo = (time: number) => {
      if (!readyRef.current) return;

      // Skip if we'd seek to basically the same frame
      if (Math.abs(time - lastDrawnTimeRef.current) < 0.02) return;

      if (seekingRef.current) {
        // Queue this time for when current seek finishes
        pendingTimeRef.current = time;
        return;
      }

      seekingRef.current = true;
      if (video.fastSeek) {
        video.fastSeek(time);
      } else {
        video.currentTime = time;
      }
    };

    // --- On seeked: draw frame and process pending seeks ---
    const onSeeked = () => {
      drawFrame();
      seekingRef.current = false;

      // If there's a pending seek, do it now
      if (pendingTimeRef.current !== null) {
        const t = pendingTimeRef.current;
        pendingTimeRef.current = null;
        seekTo(t);
      }
    };

    // --- On video ready ---
    const onCanPlay = () => {
      if (readyRef.current) return;
      readyRef.current = true;
      video.pause();
      video.currentTime = 0;
    };

    // --- Scroll handler ---
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        if (!readyRef.current) {
          ticking = false;
          return;
        }

        const wrapperRect = wrapper.getBoundingClientRect();
        const scrollableDistance = wrapper.offsetHeight - window.innerHeight;

        // How far the wrapper top has scrolled past viewport top
        const scrolled = -wrapperRect.top;
        const progress = Math.min(1, Math.max(0, scrolled / scrollableDistance));
        const targetTime = progress * (video.duration || 0);

        seekTo(targetTime);
        ticking = false;
      });
    };

    // --- Attach events ---
    video.addEventListener("canplaythrough", onCanPlay);
    video.addEventListener("seeked", onSeeked);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", resizeCanvas);

    // Already loaded?
    if (video.readyState >= 4) {
      onCanPlay();
      // Draw first frame
      setTimeout(() => {
        drawFrame();
        handleScroll();
      }, 50);
    }

    return () => {
      video.removeEventListener("canplaythrough", onCanPlay);
      video.removeEventListener("seeked", onSeeked);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="hero-scroll-wrapper">
      <div className="hero-sticky">
        {/* Canvas for smooth frame display */}
        <canvas
          ref={canvasRef}
          className="hero-canvas"
          aria-hidden="true"
        />

        {/* Hidden video source */}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          className="hero-video-source"
          aria-label="Background video"
        >
          <source src="/videos/hero-bg.webm" type="video/webm" />
        </video>

        {/* Poster fallback until video loads */}
        <img
          alt="Sunlight filtering through mulberry leaves"
          className="hero-fallback"
          src="/images/hero-bg.png"
        />

        {/* Text overlay */}
        <div className="relative z-10 flex flex-col items-center text-center px-gutter">
          <h1 className="hero-title gsap-reveal">
            ANADOLU MİRASI
          </h1>
          <p className="hero-subtitle gsap-reveal">
            A curated collection of Anatolia&apos;s sun-drenched harvests and
            ancient culinary craft.
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-70 hover:opacity-100 transition-opacity cursor-pointer animate-bounce gsap-reveal z-10">
          <span className="font-label-caps text-label-caps tracking-widest text-white drop-shadow-md">
            SCROLL
          </span>
          <span className="material-symbols-outlined text-white drop-shadow-md">
            arrow_downward
          </span>
        </div>
      </div>
    </div>
  );
}

