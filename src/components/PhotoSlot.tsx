import Image from "next/image";
import type { Photo } from "@/lib/site";
import { LogoMark } from "./Logo";

/** Shows a photo filling its parent, or a branded placeholder if no photo is set yet. */
export function PhotoSlot({ photo, alt, sizes, priority = false, className = "" }: {
  photo: Photo | null; alt: string; sizes: string; priority?: boolean; className?: string;
}) {
  if (!photo) {
    return (
      <div aria-hidden className={`absolute inset-0 overflow-hidden bg-gradient-to-br from-brand-900 via-[#13265c] to-brand-700 ${className}`}>
        <div className="absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(135deg,#fff_0_2px,transparent_2px_22px)]" />
        <LogoMark dark className="absolute -right-6 -bottom-6 size-40 opacity-10" />
      </div>
    );
  }
  return (
    <Image src={photo.src} alt={alt} fill sizes={sizes} preload={priority} className={`object-cover ${className}`}
      style={photo.position ? { objectPosition: photo.position } : undefined} />
  );
}
