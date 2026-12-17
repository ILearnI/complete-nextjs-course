"use client";

import dynamic from "next/dynamic";

const MapCanvas = dynamic(() => import("./MapCanvas"), {
  ssr: false,
  loading: () => <p className="text-sm">Loading the map...</p>,
});

export default function TrailMap({ points }) {
  return <MapCanvas points={points} />;
}
