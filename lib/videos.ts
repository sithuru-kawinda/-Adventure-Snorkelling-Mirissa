import urls from "@/data/videoUrls.json";

export type VideoPath = keyof typeof urls;

/** Cloudinary URL for a video. Keys are the original paths (e.g. "/videos/home-hero.mp4"). */
export function cdn(path: VideoPath): string {
  return urls[path];
}
