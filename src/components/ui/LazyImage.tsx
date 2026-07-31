"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

type LazyImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
  fill?: boolean;
};

export function LazyImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className,
  containerClassName,
  fill = false,
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-stone-200",
        !fill && "h-auto w-full",
        containerClassName,
      )}
    >
      {/* Blur placeholder pulse */}
      {!isLoaded && (
        <div className="absolute inset-0 animate-pulse bg-stone-200" />
      )}
      <Image
        src={src}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        priority={priority}
        onLoad={() => setIsLoaded(true)}
        className={cn(
          "transition-opacity duration-500",
          isLoaded ? "opacity-100" : "opacity-0",
          fill && "object-cover",
          className,
        )}
        sizes={
          fill
            ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            : undefined
        }
      />
    </div>
  );
}
