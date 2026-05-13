"use client";

import { SplineScene } from "@/components/spline-scene";
import { VercelV0Chat } from "@/components/vercel-v0-chat";

export function HeroSection() {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex">
      {/* Ambient glow behind chat */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(99,102,241,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Left — Chat UI */}
      <div className="w-full md:w-1/2 flex items-center justify-center relative z-10 px-6 py-8">
        <VercelV0Chat />
      </div>

      {/* Right — 3D Spline scene (hidden on mobile) */}
      <div className="hidden md:block md:w-1/2 relative">
        <SplineScene
          scene="https://my.spline.design/pixeltextsetcopycopy-ouyK8yizvacyrhkfNKAMmiTd-FAL/"
          className="w-full h-full"
        />

        {/* Blend left edge into black */}
        <div
          className="absolute inset-y-0 left-0 w-40 pointer-events-none"
          style={{ background: "linear-gradient(to right, #000000, transparent)" }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)",
          }}
        />
      </div>
    </div>
  );
}
