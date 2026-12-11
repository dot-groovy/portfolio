"use client";

import { useEffect, useState } from "react";
import type { ComponentType } from "react";

export function LightningCanvasBackground() {
  const [Canvas, setCanvas] = useState<ComponentType | null>(null);

  useEffect(() => {
    void import("@/components/LightningCanvas").then((mod) => {
      setCanvas(() => mod.default);
    });
  }, []);

  if (!Canvas) return null;
  return <Canvas />;
}
