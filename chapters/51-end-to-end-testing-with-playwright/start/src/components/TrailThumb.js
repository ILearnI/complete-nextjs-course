import Image from "next/image";
import { ViewTransition } from "react";

export default function TrailThumb({ trail, size, px }) {
  return (
    <ViewTransition name={`trail-${trail.slug}`} share="morph" default="none">
      <Image
        src={`/trails/${trail.slug}.jpg`}
        alt={trail.name}
        width={px}
        height={px}
        className={`${size} rounded-xl object-cover`}
      />
    </ViewTransition>
  );
}
