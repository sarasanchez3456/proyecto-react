import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageWrapperProps {
  src: string;
  alt: string;
  aspectRatio?: "video" | "square" | "wide";
  className?: string;
}

export default function ImageWrapper({ src, alt, aspectRatio = "video", className }: ImageWrapperProps) {
  const aspectClass = { video: "aspect-video", square: "aspect-square", wide: "aspect-[21/9]" };
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-gray-200 w-full", aspectClass[aspectRatio], className)}>
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
  );
}