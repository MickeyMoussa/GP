"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import InfoContent, { infoBackgroundStyle } from "@/components/InfoContent";

export default function InfoPage() {
  return (
    <div className="min-h-screen relative text-white" style={infoBackgroundStyle}>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/60 via-[#140a12]/85 to-[#09060b]/95" />
      <Header />
      <main className="relative z-10">
        <InfoContent />
      </main>
      <Footer />
    </div>
  );
}
