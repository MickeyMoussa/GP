"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import InfoContent from "@/components/InfoContent";

export default function InfoPage() {
  return (
    <div className="min-h-screen relative text-white">
      <Header />
      <main className="relative z-10">
        <InfoContent />
      </main>
      <Footer />
    </div>
  );
}
