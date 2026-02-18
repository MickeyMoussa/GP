import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Speakers from "@/components/Speakers";
export default function SpeakersPage() {
  return (
    <div className="min-h-screen relative text-white overflow-hidden">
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
