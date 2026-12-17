import { ViewTransition } from "react";

export default function TrailThumb({ trail, size }) {
  return (
    <ViewTransition name={`trail-${trail.slug}`} share="morph" default="none">
      <img
        src={`/trails/${trail.slug}.jpg`}
        alt={trail.name}
        className={`${size} rounded-xl object-cover`}
      />
    </ViewTransition>
  );
}
