"use client";

import Video from "@/components/ui/Video";
import { useEffect, useRef } from "react";
import styles from "./project-hero.module.css";

interface ProjectHeroProps {
  title: string;
  tags?: string[];
  image: string;
  video?: string;
  imagePosition?: string;
  /** Hero video playback speed. */
  videoSpeed?: number;
  /** Loop only this range of the hero video, in seconds: [start, end]. */
  videoLoop?: [number, number];
}

export default function ProjectHero({
  title,
  tags = [],
  image,
  video,
  imagePosition,
  videoSpeed = 0.33,
  videoLoop,
}: ProjectHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [loopStart, loopEnd] = videoLoop ?? [0, undefined];

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.currentTime = loopStart;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(section);

    // Range loop: jump back to the start when playback passes the end (or the file ends).
    const wrap = () => {
      if (loopEnd === undefined) return;
      if (video.ended || video.currentTime >= loopEnd) {
        video.currentTime = loopStart;
        video.play().catch(() => {});
      }
    };
    video.addEventListener("timeupdate", wrap);
    video.addEventListener("ended", wrap);

    return () => {
      observer.disconnect();
      video.removeEventListener("timeupdate", wrap);
      video.removeEventListener("ended", wrap);
    };
  }, [loopStart, loopEnd]);

  return (
    <section ref={sectionRef} className={styles.projectHero}>
      <div className={styles.projectHeroFrame}>
        <div className={styles.projectHeroCard}>
          {video ? (
            <Video
              ref={videoRef}
              src={video}
              poster={image}
              muted
              playsInline
              playbackRate={videoSpeed}
              startTime={videoLoop ? loopStart : undefined}
              className={styles.projectHeroImage}
            />
          ) : (
            <img
              src={image}
              alt=""
              className={styles.projectHeroImage}
              style={imagePosition ? { objectPosition: imagePosition } : undefined}
            />
          )}

          {/* Top white strip - full width */}
          <div className={styles.projectHeroStrip} aria-hidden="true" />

          {/* Title tab - hangs down on the left, the title's 2nd line lives in the overhang */}
          <div className={styles.projectHeroTab}>
            <h1 className={styles.projectHeroTitle}>{title}</h1>
          </div>

          {/* Tag pills - top-right of the strip */}
          <div className={styles.projectHeroTags}>
            {tags && tags.map((tag) => (
              <span key={tag} className={styles.projectHeroTag}>{tag}</span>
            ))}
          </div>

          {/* Accent notch - bottom-right */}
          <div className={styles.projectHeroAccent} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
