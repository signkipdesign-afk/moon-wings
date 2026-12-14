"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = SITE_CONFIG.heroFrameCount;

function frameSrc(index: number) {
  const padded = String(index + 1).padStart(3, "0");
  return `/hero-frames/ezgif-frame-${padded}.webp`;
}

export default function HeroScrollCanvas() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beat1Ref = useRef<HTMLDivElement>(null);
  const beat2Ref = useRef<HTMLDivElement>(null);
  const beat3Ref = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const images: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    const playhead = { frame: 0 };
    let loadedCount = 0;
    let disposed = false;

    const drawCover = (img: HTMLImageElement) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = targetW / targetH;

      let drawW = targetW;
      let drawH = targetH;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawW = targetW;
        drawH = targetW / imgRatio;
        offsetY = (targetH - drawH) * 0.5;
      } else {
        drawH = targetH;
        drawW = targetH * imgRatio;
        offsetX = (targetW - drawW) * 0.5;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const renderFrame = (index: number) => {
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(index)));
      const direct = images[clamped];
      if (direct && direct.complete && direct.naturalWidth > 0) {
        drawCover(direct);
        return;
      }
      // Fallback to nearest loaded frame so scrubbing never flashes blank
      for (let d = 1; d < FRAME_COUNT; d++) {
        const prev = clamped - d >= 0 ? images[clamped - d] : null;
        if (prev && prev.complete && prev.naturalWidth > 0) {
          drawCover(prev);
          return;
        }
        const next = clamped + d < FRAME_COUNT ? images[clamped + d] : null;
        if (next && next.complete && next.naturalWidth > 0) {
          drawCover(next);
          return;
        }
      }
    };

    const loadImage = (idx: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.src = frameSrc(idx);
        img.onload = () => {
          if (disposed) return resolve();
          images[idx] = img;
          loadedCount++;
          const pct = Math.round((loadedCount / FRAME_COUNT) * 100);
          setLoadProgress(pct);
          if (idx === 0) {
            renderFrame(playhead.frame);
          }
          resolve();
        };
        img.onerror = () => {
          loadedCount++;
          resolve();
        };
      });

    // Fast-track first frame + key stride frames so preloader closes quickly
    const initialPriority: number[] = [0];
    for (let i = 1; i < FRAME_COUNT; i += 6) initialPriority.push(i);

    const safetyTimer = window.setTimeout(() => {
      if (!disposed) setPreloaderDone(true);
    }, 2800);

    Promise.all(initialPriority.map(loadImage)).then(() => {
      if (disposed) return;
      renderFrame(0);
      setPreloaderDone(true);
      window.clearTimeout(safetyTimer);

      // Background stream remaining frames in batches
      const remaining: number[] = [];
      for (let i = 0; i < FRAME_COUNT; i++) {
        if (!initialPriority.includes(i)) remaining.push(i);
      }
      const batchSize = 8;
      const loadNextBatch = (offset: number) => {
        if (disposed || offset >= remaining.length) return;
        const slice = remaining.slice(offset, offset + batchSize);
        Promise.all(slice.map(loadImage)).then(() => {
          loadNextBatch(offset + batchSize);
        });
      };
      loadNextBatch(0);
    });

    const onResize = () => renderFrame(playhead.frame);
    window.addEventListener("resize", onResize);

    // GSAP ScrollTrigger pinned timeline
    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=420%",
          scrub: 0.45,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      // Scrub image sequence from frame 0 to 149 across the first 72% of scroll
      tl.to(
        playhead,
        {
          frame: FRAME_COUNT - 1,
          ease: "none",
          duration: 0.72,
          onUpdate: () => renderFrame(playhead.frame),
        },
        0
      );

      // Beat 1 fades out early
      if (beat1Ref.current) {
        tl.to(
          beat1Ref.current,
          { opacity: 0, y: -40, duration: 0.14, ease: "power2.in" },
          0.06
        );
      }

      // Beat 2 fades in mid-scroll (Weston's Vitamin C spotlight)
      if (beat2Ref.current) {
        tl.fromTo(
          beat2Ref.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.12, ease: "power2.out" },
          0.24
        ).to(
          beat2Ref.current,
          { opacity: 0, y: -36, duration: 0.12, ease: "power2.in" },
          0.44
        );
      }

      // Beat 3 fades in at the splash climax and completes as the last frame arrives
      if (beat3Ref.current) {
        tl.fromTo(
          beat3Ref.current,
          { opacity: 0, y: 44 },
          { opacity: 1, y: 0, duration: 0.14, ease: "power2.out" },
          0.56
        );
      }

      // Hold the final end screen pinned cleanly so users see it fully before next section
      tl.to({}, { duration: 0.3 }, 0.7);
    }, section);

    return () => {
      disposed = true;
      window.clearTimeout(safetyTimer);
      window.removeEventListener("resize", onResize);
      gsapCtx.revert();
    };
  }, []);

  return (
    <>
      {/* Sleek Brand Preloader */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#c80e13] transition-all duration-700 ${
          preloaderDone
            ? "opacity-0 pointer-events-none scale-[1.03]"
            : "opacity-100"
        }`}
        aria-hidden={preloaderDone}
      >
        <img
          src="/images/moonwings-logo.png"
          alt={SITE_CONFIG.companyName}
          className="h-24 sm:h-28 w-auto object-contain mb-7 drop-shadow-[0_0_18px_rgba(255,255,255,0.7)]"
        />
        <p className="font-display text-white tracking-[0.26em] text-sm sm:text-base uppercase mb-4">
          Loading Experience
        </p>
        <div className="w-56 sm:w-64 h-1.5 rounded-full bg-white/25 overflow-hidden">
          <div
            className="h-full bg-[#ffe01b] rounded-full transition-all duration-200"
            style={{ width: `${Math.max(8, loadProgress)}%` }}
          />
        </div>
      </div>

      {/* Pinned Canvas Scrollytelling Hero */}
      <section
        id="home"
        ref={sectionRef}
        className="relative w-full h-screen overflow-hidden bg-[#0e1e30]"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
          aria-label="Weston's Vitamin C animated desert splash sequence"
        />

        {/* Subtle editorial gradient vignettes for crisp text legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/25" />

        {/* Beat 1: Opening Brand Introduction */}
        <div
          ref={beat1Ref}
          className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-between pt-28 pb-10"
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/35 backdrop-blur-md border border-white/25 px-4 py-1.5 mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#ffe01b]" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Flagship Product · Sultanate of Oman
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase text-white leading-[0.94] drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
              Moon Wings
              <span className="block text-[#ffe01b]">Trading LLC</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/95 font-medium max-w-md drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="bg-black/35 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 text-white">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#ffe01b] font-semibold">
                Now Pouring
              </p>
              <p className="font-display text-xl sm:text-2xl font-semibold tracking-wide">
                Weston&apos;s Vitamin C
              </p>
            </div>

            <div className="flex items-center gap-2.5 text-white text-xs font-semibold uppercase tracking-[0.2em] drop-shadow">
              <span>Scroll to ignite</span>
              <span className="w-8 h-8 rounded-full border border-white/50 flex items-center justify-center animate-bounce">
                <ArrowDown className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>

        {/* Beat 2: Mid-scroll Flagship Story */}
        <div
          ref={beat2Ref}
          className="pointer-events-none opacity-0 absolute inset-0 z-10 flex items-center"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full flex justify-start">
            <div className="max-w-md bg-black/45 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-8 text-white shadow-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-2">
                Our Flagship Beverage
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[0.98]">
                Pure Citrus.
                <span className="block text-[#ffe01b]">Built For Oman.</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
                Crafted for refreshing energy across Oman&apos;s sun-drenched
                cities and highways — backed by Moon Wings&apos; dedicated sales
                force, warehousing, and retail distribution.
              </p>
            </div>
          </div>
        </div>

        {/* Beat 3: Splash Climax CTA */}
        <div
          ref={beat3Ref}
          className="opacity-0 absolute inset-0 z-10 flex items-end pb-14 sm:pb-20"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-lg bg-black/50 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-7 text-white shadow-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-2">
                Proven Market Execution
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase leading-[0.96]">
                175,000+ Cases.
                <span className="block text-white/95">5 Regions Strong.</span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-white/85">
                Flagship beverage leadership paired with Coca-Cola South Batinah
                and McCoy Ice Tea distribution across the Sultanate.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pointer-events-auto">
              <a
                href="#westons"
                className="inline-flex items-center gap-2 bg-[#ffe01b] hover:bg-[#f5b700] text-[#14110f] font-display font-bold uppercase tracking-wider text-sm px-6 py-3.5 rounded-full shadow-xl transition-transform hover:-translate-y-0.5"
              >
                Explore Weston&apos;s
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#partner"
                className="inline-flex items-center gap-2 bg-[#c80e13] hover:bg-[#990a0e] text-white font-display font-bold uppercase tracking-wider text-sm px-6 py-3.5 rounded-full shadow-xl transition-transform hover:-translate-y-0.5"
              >
                Partner With Us
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Progress Strip */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15 z-20">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-[#c80e13] via-[#fb8500] to-[#ffe01b] origin-left scale-x-0"
          />
        </div>
      </section>
    </>
  );
}
