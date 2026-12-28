import { Footer } from "./_components/Footer";
import { Header } from "./_components/Header";
import { PageTransition } from "./_components/PageTransition";
import { SmoothScroll } from "./_components/SmoothScroll";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="fs-landing relative flex flex-1 flex-col overflow-x-clip">
      <SmoothScroll />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        className="relative z-10 flex flex-1 flex-col overflow-clip rounded-b-[28px] bg-[color:var(--color-ink)] shadow-[0_1px_0_rgba(255,255,255,0.08)] sm:rounded-b-[40px]"
      >
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}
