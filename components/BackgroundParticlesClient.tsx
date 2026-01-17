"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const BackgroundParticles = dynamic(() => import("./BackgroundParticles"), { ssr: false });

export default function BackgroundParticlesClient() {
  const [renderParticles, setRenderParticles] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setRenderParticles(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (!renderParticles) return null;
  return <BackgroundParticles />;
}
