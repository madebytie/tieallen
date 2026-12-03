// Videos hosted on Mux (environment: madebytie.com, production).
// <Video src="..."> streams from Mux when src is a key here; any other src
// plays as a normal local file from /public.
//
// Keys are path-style ids (each asset's Mux passthrough is set to its key).
// New videos are uploaded to Mux only, so their key may not exist in /public.
// To add one:
//   mux assets create --upload <file> -p public --passthrough "<key>" --video-quality basic -y --wait --agent
// List them with: mux assets list --agent
export const MUX_PLAYBACK_IDS: Record<string, string> = {
  "/assets/home-intro.mp4":
    "ivrQeziwVw00kcT01lrArdK6sGFhODe9KnL01mN9w02QtR8",
  // Mux only (source: Desktop/success-path.mov)
  "/projects/porchlyte-success-path/success-path.mov":
    "01Xdbp00gGqIsvdFAMzEcpoWXjhKjLCiqsQasG1j00QpFc",
  // Mux only (source: public/projects/subtle-energy/intentino-session.mov)
  "/projects/subtle-energy/intention-session.mov":
    "gT2KpCjAxxqPkSlAbWsf5NciR5B901cby9gMf9d6zWPw",
  // Mux only (source: public/projects/subtle-energy/ses-quiz-video.mov)
  "/projects/subtle-energy/quiz-flow.mov":
    "qXfA01QmtYuWTpbX9GNilxL02WBF9epNZbBhKFVMIR2UM",
};

export function muxPlaybackId(src: string | undefined): string | undefined {
  return src ? MUX_PLAYBACK_IDS[src] : undefined;
}
