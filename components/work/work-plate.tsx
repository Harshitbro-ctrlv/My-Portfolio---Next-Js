"use client";

import Image from "next/image";
import { useParallax } from "@/hooks/use-parallax";
import { cn } from "@/lib/utils";

/**
 * The media frame shared by every project. Hover state is inherited from the
 * closest `.group` ancestor so the title and the image react together.
 */
export function WorkPlate({
  src,
  alt,
  aspect,
  sizes,
  priority = false,
  strength = 36,
  className,
}: {
  src: string;
  alt: string;
  aspect: string;
  sizes: string;
  priority?: boolean;
  strength?: number;
  className?: string;
}) {
  const parallaxRef = useParallax<HTMLDivElement>(strength);

  return (
    <div className={cn("plate", aspect, className)}>
      <div ref={parallaxRef} className="plate-parallax">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="plate-img"
        />
      </div>
      <span aria-hidden className="plate-tint" />
    </div>
  );
}
