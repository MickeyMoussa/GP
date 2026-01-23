import type { Metadata } from "next";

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
    <div className="min-h-screen relative text-white bg-subtle-glow overflow-x-clip">
      <header>
        <div className="fixed inset-0 bg-main-gradient z-0" />
      </header>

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
