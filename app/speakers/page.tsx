import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Speakers from "@/components/Speakers";
import { infoBackgroundStyle } from "@/components/InfoContent";

export default function SpeakersPage() {
  return (
    <div className="min-h-screen relative text-white overflow-hidden" style={infoBackgroundStyle}>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/60 via-[#140a12]/85 to-[#09060b]/95" />

      <div className="relative z-10 w-full">
        <Header />

        <main className="w-full pt-24 pb-16">
          <Speakers />
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
