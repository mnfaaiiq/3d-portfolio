"use client";

import { useState, useEffect } from "react";
import Scene from "@/components/canvas/Scene";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import TechStack from "@/components/sections/TechStack";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { useScrollSync } from "@/hooks/useScrollSync";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const scrollProgress = useScrollSync();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#030303]">
        <div className="text-white/20 text-xs tracking-[0.5em] animate-pulse uppercase">
          Loading Experience
        </div>
      </div>
    );
  }

  return (
    <main className="h-screen w-full relative">
      {/* 3D Background */}
      <Scene scrollProgress={scrollProgress} />

      {/* HTML Scroll Layer */}
      <div
        id="scroll-container"
        className="relative z-10 h-screen w-full overflow-y-auto overflow-x-hidden"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
      >
        <div className="min-h-[500vh]">
          <Hero />
          <Projects />
          <TechStack />
          <Contact />
          <Footer />
        </div>
      </div>
    </main>
  );
}
