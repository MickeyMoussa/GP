"use client";

import Link from "next/link";
import BackgroundParticlesClient from "../../components/BackgroundParticlesClient";
import MinimalNavBar from "../../components/MinimalNavBar";

export default function InfoPage() {
  return (
    <main className="min-h-screen bg-main-gradient bg-subtle-glow relative overflow-hidden text-white">
      <MinimalNavBar />
      <BackgroundParticlesClient />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative z-10">
        <div className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-black/50 backdrop-blur-md p-6 sm:p-10 space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-sinter">
            Info
          </h1>
          <p className="text-base sm:text-lg text-white/70">
            This page is under construction.
          </p>

          <div>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/15 border border-white/15 px-5 py-2.5 text-sm font-semibold transition"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
