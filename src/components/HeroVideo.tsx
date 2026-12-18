"use client";

import Image from "next/image";
import { useState } from "react";

interface HeroVideoProps {
  videoSrc?: string;
  posterSrc?: string;
  alt?: string;
}

export default function HeroVideo({
  videoSrc = "/videos/hero.mp4",
  posterSrc = "/images/qur.jpg",
  alt = "AL HARAM Institute",
}: HeroVideoProps) {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      {/* Animated fallback image (visible while video loads or if video file is missing) */}
      <Image
        src={posterSrc}
        alt={alt}
        fill
        priority
        className="object-cover object-center animate-kenburns scale-105"
      />

      {/* Splash background video */}
      {!videoFailed && (
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={posterSrc}
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source
            src={videoSrc}
            type="video/mp4"
            onError={() => setVideoFailed(true)}
          />
        </video>
      )}
    </div>
  );
}
