import { useState } from "react";

type Props = {
  imageHint: string;
  name: string;
  className?: string;
  size?: number;
};

// Curated Unsplash photo IDs per product hint for deterministic, beautiful images
const PHOTO_IDS: Record<string, string> = {
  candle: "photo-1600197077678-fa2c4eb4ad55",
  vase: "photo-1612160609504-334ff8d4fba1",
  pampas: "photo-1588714477688-de28bc70c63f",
  journal: "photo-1456735190827-d1262f71b8a3",
  botanical: "photo-1487530811015-780073b63bab",
  terracotta: "photo-1485955900006-10f4d324d411",
  incense: "photo-1602928298849-f2cd284d3723",
  scrunchie: "photo-1583394293214-0d7f48e73cda",
  "washi tape": "photo-1584907797015-7554cd315667",
  crystal: "photo-1602523961358-f9f03dd557db",
  "tote bag": "photo-1591085686350-798c0f9faa7f",
  eucalyptus: "photo-1591857177580-dc82b9ac4e1e",
};

export function ProductImage({
  imageHint,
  name,
  className = "",
  size = 400,
}: Props) {
  const [error, setError] = useState(false);
  const photoId = PHOTO_IDS[imageHint.toLowerCase()];
  const src = photoId
    ? `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${size}&q=80`
    : `https://source.unsplash.com/${size}x${size}/?${encodeURIComponent(imageHint)}`;

  if (error) {
    return (
      <div
        className={`bg-muted flex items-center justify-center ${className}`}
        aria-label={name}
      >
        <span className="text-muted-foreground text-sm font-body">{name}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      className={className}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
}
