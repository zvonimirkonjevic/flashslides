import { Footer } from "./_components/Footer";
import { Header } from "./_components/Header";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="fs-landing relative flex flex-1 flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="relative flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
