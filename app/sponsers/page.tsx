import type { Metadata } from "next";

import BackgroundParticlesClient from "@/components/BackgroundParticlesClient";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import Sponsors from "@/components/Sponsors";

export const metadata: Metadata = {
  title: "Gaming+ | Sponsors",
  description:
    "Discover Gaming+ sponsors and partners who make the experience possible across strategic, platinum, gold, and silver tiers.",
};

export default function SponsorsPage() {
  return (
    <div className="min-h-screen relative text-white bg-subtle-glow overflow-hidden">
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <BackgroundParticlesClient />

      <div className="relative z-10 w-full">
        <Header />

        <main className="w-full pt-24 pb-16">
          <section id="sponsors" aria-label="Sponsors Section" className="max-w-6xl mx-auto px-4">
            <Sponsors />
          </section>
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
