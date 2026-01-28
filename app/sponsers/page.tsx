import type { Metadata } from "next";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import Sponsors from "@/components/Sponsors";
import { infoBackgroundStyle } from "@/components/InfoContent";

const sponsorsBackgroundStyle = {
  ...infoBackgroundStyle,
  backgroundImage: `
    radial-gradient(circle at 12% 18%, rgba(236,1,68,0.18), transparent 35%),
    radial-gradient(circle at 82% 12%, rgba(203,1,182,0.16), transparent 35%),
    radial-gradient(circle at 20% 80%, rgba(255,36,145,0.14), transparent 32%),
    radial-gradient(circle at 85% 75%, rgba(236,1,68,0.12), transparent 30%),
    linear-gradient(140deg, rgba(10,6,10,0.96), rgba(18,9,16,0.98))
  `,
  backgroundSize: "100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%",
  backgroundRepeat: "no-repeat, no-repeat, no-repeat, no-repeat, no-repeat",
  backgroundBlendMode: "screen, screen, screen, screen, normal",
};

export const metadata: Metadata = {
  title: "Gaming+ | Sponsors",
  description:
    "Discover Gaming+ sponsors and partners who make the experience possible across strategic, platinum, gold, and silver tiers.",
};

export default function SponsorsPage() {
  return (
    <div
      className="min-h-screen relative text-white overflow-x-clip"
      style={sponsorsBackgroundStyle}
    >
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/60 via-[#140a12]/85 to-[#09060b]/95" />

      <div className="relative z-10 w-full">
        <Header />

        <main className="w-full pt-24 pb-16">
          <section id="sponsors" aria-label="Sponsors Section" className="w-full">
            <Sponsors />
          </section>
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
