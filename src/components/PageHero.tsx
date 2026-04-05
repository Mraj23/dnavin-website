"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  video?: string;
  poster?: string;
  titleClassName?: string;
}

function getYouTubeEmbedUrl(url: string) {
  try {
    const parsedUrl = new URL(url);
    const host = parsedUrl.hostname.replace(/^www\./, "");
    let videoId = "";

    if (host === "youtu.be") {
      videoId = parsedUrl.pathname.slice(1);
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsedUrl.pathname === "/watch") {
        videoId = parsedUrl.searchParams.get("v") ?? "";
      } else if (parsedUrl.pathname.startsWith("/embed/")) {
        videoId = parsedUrl.pathname.split("/embed/")[1] ?? "";
      } else if (parsedUrl.pathname.startsWith("/shorts/")) {
        videoId = parsedUrl.pathname.split("/shorts/")[1] ?? "";
      }
    }

    if (!videoId) {
      return null;
    }

    return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&playsinline=1&rel=0&modestbranding=1&enablejsapi=1`;
  } catch {
    return null;
  }
}

export default function PageHero({
  title,
  subtitle,
  image,
  video,
  poster,
  titleClassName = "",
}: PageHeroProps) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const youtubeEmbedUrl = video ? getYouTubeEmbedUrl(video) : null;

  useEffect(() => {
    const handleScroll = () => {
      if (!mediaRef.current) return;
      const scrolled = window.scrollY;
      mediaRef.current.style.transform = `translateY(${scrolled * 0.25}px)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const muteYouTubeVideo = () => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({
        event: "command",
        func: "mute",
        args: [],
      }),
      "https://www.youtube.com",
    );

    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({
        event: "command",
        func: "setVolume",
        args: [0],
      }),
      "https://www.youtube.com",
    );
  };

  return (
    <section className="relative flex h-[70vh] min-h-[500px] items-end overflow-hidden">
      <div ref={mediaRef} className="absolute inset-0 will-change-transform">
        {youtubeEmbedUrl ? (
          <div className="absolute inset-0 overflow-hidden">
            <iframe
              ref={iframeRef}
              src={youtubeEmbedUrl}
              title={title}
              allow="autoplay; fullscreen; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={muteYouTubeVideo}
              className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 scale-110 border-0"
            />
          </div>
        ) : video ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={poster}
            className="absolute inset-0 w-full h-full object-cover scale-110"
          >
            <source src={video} type="video/mp4" />
          </video>
        ) : image ? (
          <Image
            src={image}
            alt=""
            fill
            className="object-cover scale-110"
            priority
          />
        ) : null}
      </div>
      <div className="hero-overlay absolute inset-0" />

      <div className="relative z-10 site-container w-full pb-44 md:pb-52 lg:pb-56 xl:pb-60">
        {subtitle && (
          <p className="section-label !text-white/60 !mb-2 animate-fade-up">
            {subtitle}
          </p>
        )}
        <h1
          className={`font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wide leading-[1.15] animate-fade-up delay-200 max-w-3xl ${titleClassName}`}
        >
          {title}
        </h1>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
