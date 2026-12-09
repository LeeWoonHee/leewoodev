"use client";

import dynamic from "next/dynamic";
import type { HeroSceneProps } from "./HeroScene";

const DynamicHeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="scene-container" aria-hidden="true">
      <div className="scene-vignette" />
      <div className="scene-noise" />
    </div>
  ),
});

export default function HeroSceneLoader(props: HeroSceneProps) {
  return <DynamicHeroScene {...props} />;
}
