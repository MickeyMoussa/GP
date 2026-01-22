import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ClosedPageNotice from "@/components/ClosedPageNotice";

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen relative text-white bg-subtle-glow overflow-hidden">
      <div className="fixed inset-0 bg-main-gradient z-0" />

      <div className="relative z-10 w-full">
        <Header />

        <main className="w-full pt-24 pb-16">
          <ClosedPageNotice
            title="Leaderboard Page Temporarily Closed"
            message="We will reopen the leaderboard soon. Stay tuned for upcoming updates."
          />
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
