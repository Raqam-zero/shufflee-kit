export interface BuiltInMediaItem {
  label: string;
  src: string;
  group: "Gym & Hero" | "Services" | "Trainers" | "Facilities" | "Members" | "Videos";
}

export const BUILT_IN_IMAGES: BuiltInMediaItem[] = [
  // Gym & Hero
  { label: "StrongX Slide 1", src: "/images/powergym/carousel/slide-1.jpg", group: "Gym & Hero" },
  { label: "StrongX Slide 2", src: "/images/powergym/carousel/slide-2.jpg", group: "Gym & Hero" },
  { label: "StrongX Slide 3", src: "/images/powergym/carousel/slide-3.jpg", group: "Gym & Hero" },
  { label: "Heavyset Ropes", src: "/images/heavyset/hero-ropes.jpg", group: "Gym & Hero" },
  { label: "Rep Republic Hero", src: "/images/reprepublic/img-02.png", group: "Gym & Hero" },
  { label: "SHIFT Hero", src: "/images/shift/XqowYh16yQDfwk81OtNJkH7kbBI.jpg", group: "Gym & Hero" },
  { label: "SHIFT Hours Floor", src: "/images/shift/QsDt4HX0GrsIH8TZazlDfRTqJF4.jpg", group: "Gym & Hero" },
  { label: "SHIFT Together", src: "/images/shift/30IS0bIKtgSitUD2oC7Gowi9OOY.jpg", group: "Gym & Hero" },
  { label: "Rep Republic Fighter", src: "/images/reprepublic/img-06.webp", group: "Gym & Hero" },
  { label: "Rep Republic Sled", src: "/images/reprepublic/img-17.webp", group: "Gym & Hero" },

  // Services
  { label: "Gym Training", src: "/images/powergym/services/service-gym.jpg", group: "Services" },
  { label: "CrossFit", src: "/images/powergym/services/service-crossfit.jpg", group: "Services" },
  { label: "Cardio", src: "/images/powergym/services/service-cardio.jpg", group: "Services" },
  { label: "Boxing", src: "/images/heavyset/program-boxing.jpg", group: "Services" },
  { label: "Strength", src: "/images/heavyset/program-strength.jpg", group: "Services" },
  { label: "HIIT", src: "/images/heavyset/program-hiit.jpg", group: "Services" },
  { label: "Open Gym", src: "/images/heavyset/program-opengym.jpg", group: "Services" },
  { label: "Swimming", src: "/images/powergym/services/service-swimming.jpg", group: "Services" },
  { label: "Massage", src: "/images/powergym/services/service-massage.jpg", group: "Services" },

  // Trainers
  { label: "Coach Marcus", src: "/images/heavyset/coach-marcus.jpg", group: "Trainers" },
  { label: "Coach Nia", src: "/images/heavyset/coach-nia.jpg", group: "Trainers" },
  { label: "Coach Leo", src: "/images/heavyset/coach-leo.jpg", group: "Trainers" },
  { label: "Coach Sara", src: "/images/heavyset/coach-sara.jpg", group: "Trainers" },
  { label: "Trainer Joris", src: "/images/shift/Wp14mpSGTIxUf0y8pxsp1seLHZ4.jpg", group: "Trainers" },
  { label: "Trainer Mila", src: "/images/shift/dOMBUOJ9DzoR2R3rAtxO4cMozcQ.jpg", group: "Trainers" },
  { label: "Trainer Noor", src: "/images/shift/xdLbXUZSijtXEz2AELXAI63bPg.jpg", group: "Trainers" },
  { label: "Hassan Al-Qaisoom", src: "/images/powergym/trainers/01-hassan-alqaisoom-cover.jpg", group: "Trainers" },
  { label: "Abdullah Buhaleem", src: "/images/powergym/trainers/02-abdullah-buhaleem-cover.jpg", group: "Trainers" },

  // Facilities
  { label: "Facility 1", src: "/images/powergym/facilities/facility-1.jpg", group: "Facilities" },
  { label: "Facility 2", src: "/images/powergym/facilities/facility-2.jpg", group: "Facilities" },
  { label: "Downtown Club", src: "/images/reprepublic/img-13.webp", group: "Facilities" },
  { label: "Westside Arena", src: "/images/reprepublic/img-14.webp", group: "Facilities" },
  { label: "Free Weights", src: "/images/shift/B8JJHoncxWaON5OWmLBhlSJ8IA.jpg", group: "Facilities" },
  { label: "The Rig", src: "/images/shift/W4Tb1yQi3erHTjE5BnEVcd7qy4.jpg", group: "Facilities" },
  { label: "Recovery", src: "/images/shift/gjTpleYjMq2mY3B1eiCVjzP5uo.jpg", group: "Facilities" },
  { label: "Branch Al-Shati", src: "/images/powergym/branches/01-alshati-cover.jpg", group: "Facilities" },

  // Members
  { label: "CEO Portrait", src: "/images/reprepublic/img-01.jpg", group: "Members" },
  { label: "Member 1", src: "/images/powergym/members/01-shemagh.jpg", group: "Members" },
  { label: "Member 2", src: "/images/powergym/members/02-gym-tee.jpg", group: "Members" },
  { label: "Member 3", src: "/images/reprepublic/img-18.webp", group: "Members" },
  { label: "Member 4", src: "/images/reprepublic/img-20.jpg", group: "Members" },
];

export const BUILT_IN_VIDEOS: BuiltInMediaItem[] = [
  { label: "StrongX YouTube Hero", src: "https://www.youtube.com/watch?v=9J3gUemvjLg", group: "Videos" },
  { label: "Rep Republic Experience (WebM)", src: "/videos/reprepublic/video-01.webm", group: "Videos" },
  { label: "Rep Republic FAQ (MP4)", src: "/videos/reprepublic/video-02.mp4", group: "Videos" },
  { label: "Rep Republic Trial (WebM)", src: "/videos/reprepublic/video-03.webm", group: "Videos" },
  { label: "Editor Demo Loop (MP4)", src: "/assets/info/drag-drop.mp4", group: "Videos" },
];

export function parseYouTubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    const host = url.hostname.toLowerCase();
    if (host.includes("youtu.be")) {
      const seg = url.pathname.split("/").filter(Boolean)[0];
      return seg && /^[a-zA-Z0-9_-]{11}$/.test(seg) ? seg : null;
    }
    if (host.includes("youtube.com") || host.includes("youtube-nocookie.com")) {
      const vParam = url.searchParams.get("v");
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;
      const parts = url.pathname.split("/").filter(Boolean);
      const embedIdx = parts.findIndex((p) => p === "embed" || p === "shorts" || p === "live");
      if (embedIdx >= 0 && parts[embedIdx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[embedIdx + 1])) {
        return parts[embedIdx + 1];
      }
    }
  } catch {
    // not a valid URL
  }
  return null;
}

export function isDirectVideoSource(input: string): boolean {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return false;
  if (trimmed.startsWith("data:video/")) return true;
  if (trimmed.startsWith("blob:")) return true;
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed) || trimmed.startsWith("/videos/");
}

export function buildYouTubeEmbedSrc(videoId: string, startSec = 0): string {
  const safeStart = Math.max(0, Math.round(startSec));
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&start=${safeStart}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&cc_load_policy=0&disablekb=1&fs=0&playsinline=1&enablejsapi=1`;
}

export async function readImageFileAsDataUrl(file: File): Promise<string> {
  if (file.type === "image/svg+xml" || file.size <= 160 * 1024) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Failed to read image file"));
      reader.readAsDataURL(file);
    });
  }

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      try {
        const maxDim = 1440;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error("Canvas not available"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outType = file.type === "image/png" ? "image/png" : "image/jpeg";
        const dataUrl = canvas.toDataURL(outType, 0.84);
        URL.revokeObjectURL(objectUrl);
        resolve(dataUrl);
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Failed to decode image"));
    };
    img.src = objectUrl;
  });
}

export async function readVideoFileAsSource(file: File): Promise<string> {
  if (file.size <= 3.5 * 1024 * 1024) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Failed to read video file"));
      reader.readAsDataURL(file);
    });
  }
  return URL.createObjectURL(file);
}
