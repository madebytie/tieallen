"use client";

import MuxVideo from "@mux/mux-video-react";
import { useCallback, useEffect, useRef, type Ref, type VideoHTMLAttributes } from "react";
import { muxPlaybackId } from "@/data/mux-videos";

type VideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src"> & {
  /** Original /public path. Played from Mux via HLS when it's in MUX_PLAYBACK_IDS. */
  src?: string;
  ref?: Ref<HTMLVideoElement>;
  /** Applied after the stream loads (loading resets playbackRate, so a ref callback isn't enough). */
  playbackRate?: number;
  /** Seconds to start from. */
  startTime?: number;
};

/**
 * Drop-in <video> replacement. Renders a real <video> element either way, so
 * classNames, refs, play()/pause() and media events behave the same.
 */
export default function Video({
  src,
  ref,
  playbackRate,
  startTime,
  poster,
  preload,
  children,
  ...rest
}: VideoProps) {
  const elRef = useRef<HTMLVideoElement | null>(null);
  const playbackId = muxPlaybackId(src);

  const setRef = useCallback(
    (el: HTMLVideoElement | null | undefined) => {
      elRef.current = el ?? null;
      if (typeof ref === "function") ref(el ?? null);
      else if (ref) ref.current = el ?? null;
    },
    [ref],
  );

  useEffect(() => {
    const el = elRef.current;
    if (!el || (!playbackRate && !(startTime && !playbackId))) return;
    const apply = () => {
      if (playbackRate) {
        el.defaultPlaybackRate = playbackRate;
        el.playbackRate = playbackRate;
      }
      // Mux handles startTime itself; native files need it set once metadata is in.
      if (startTime && !playbackId && el.currentTime < startTime) el.currentTime = startTime;
    };
    if (el.readyState >= 1) apply();
    el.addEventListener("loadedmetadata", apply);
    return () => el.removeEventListener("loadedmetadata", apply);
  }, [playbackRate, startTime, playbackId]);

  if (playbackId) {
    return (
      <MuxVideo
        {...rest}
        ref={setRef}
        playbackId={playbackId}
        preload={preload as "" | "none" | "metadata" | "auto" | undefined}
        streamType="on-demand"
        startTime={startTime}
        capRenditionToPlayerSize
        poster={poster ?? `https://image.mux.com/${playbackId}/thumbnail.webp?time=${startTime ?? 0}`}
        metadata={{ video_title: src }}
      >
        {children}
      </MuxVideo>
    );
  }

  return (
    <video {...rest} ref={setRef} src={src} poster={poster} preload={preload}>
      {children}
    </video>
  );
}
