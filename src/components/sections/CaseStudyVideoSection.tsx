"use client";

import Video from "@/components/ui/Video";
import { useEffect, useRef } from "react";
import styles from "./case-study-video-section.module.css";

interface CaseStudyVideoSectionProps {
  src: string;
  aspectRatio?: string;
  bgColor?: string;
  /**
   * Hold playback until the video is mostly in view, then play it from the
   * start; pause when it scrolls away and resume when it comes back.
   */
  playWhenVisible?: boolean;
}

export default function CaseStudyVideoSection({
  src,
  aspectRatio = "16/9",
  bgColor,
  playWhenVisible = false,
}: CaseStudyVideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!playWhenVisible || !video) return;

    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!started) {
            started = true;
            video.currentTime = 0;
          }
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [playWhenVisible]);

  return (
    <section
      className={styles.videoSection}
      style={bgColor ? { backgroundColor: bgColor } : undefined}
    >
      <div className={styles.videoFrame}>
        <div className={styles.videoWrapper} style={{ aspectRatio }}>
          <Video
            ref={videoRef}
            className={styles.video}
            src={src}
            autoPlay={!playWhenVisible}
            preload={playWhenVisible ? "metadata" : undefined}
            muted
            loop
            playsInline
          />
        </div>
      </div>
    </section>
  );
}
