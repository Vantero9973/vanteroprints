import Image from "next/image";

// Shows a print photo. Only grid tiles crop; everywhere else shows the whole photo.
//
// "natural": full width at the photo's own aspect ratio (product and club pages).
// "tile":    fills a 5:7 tile (cropping edges if needed) so every tile in a
//            grid is the same size.
export default function PrintImage({
  image,
  alt,
  sizes,
  priority = false,
  mode = "natural",
  maxHeight = "80vh",
}) {
  if (!image) {
    return (
      <div className="aspect-[5/7] w-full bg-sheet flex items-center justify-center">
        <span className="font-display text-6xl text-text-muted opacity-30">
          版
        </span>
      </div>
    );
  }

  const label = image.altText || alt || "";

  if (mode === "tile" || !image.width || !image.height) {
    return (
      <div className="aspect-[5/7] w-full relative">
        <Image
          src={image.url}
          alt={label}
          fill
          sizes={sizes}
          priority={priority}
          className={mode === "tile" ? "object-cover" : "object-contain"}
        />
      </div>
    );
  }

  return (
    <Image
      src={image.url}
      alt={label}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      className="w-full h-auto object-contain"
      style={{ maxHeight }}
    />
  );
}
