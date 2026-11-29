"use client";

import dynamic from "next/dynamic";

const LightningCanvas = dynamic(() => import("@/components/LightningCanvas"), {
  ssr: false,
});

export function LightningCanvasBackground() {
  return <LightningCanvas />;
}