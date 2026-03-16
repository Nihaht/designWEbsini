import { Image as ImageIcon } from "lucide-react";

interface PlaceholderImageProps {
  className?: string;
  text?: string;
  aspectRatio?: "video" | "square" | "portrait" | "wide" | "hero" | "auto";
}

export function PlaceholderImage({
  className = "",
  text = "[ Imagen ]",
  aspectRatio = "auto",
}: PlaceholderImageProps) {
  const aspectRatioClasses = {
    video: "aspect-video",
    square: "aspect-square",
    portrait: "aspect-[3/4]",
    wide: "aspect-[21/9]",
    hero: "aspect-[16/6]", // Wider than video for hero sections
    auto: "",
  };

  return (
    <div
      className={`bg-[#EAEAEA] flex flex-col items-center justify-center text-[#757575] w-full h-full min-h-[100px] overflow-hidden ${aspectRatioClasses[aspectRatio]} ${className}`}
    >
      <ImageIcon size={32} className="mb-2 opacity-50" />
      <span className="text-sm font-medium tracking-wide opacity-80">
        {text}
      </span>
    </div>
  );
}
