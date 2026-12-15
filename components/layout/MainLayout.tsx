import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="site-shell">
      <div className="site-wash" aria-hidden="true" />
      <div className="site-grain" aria-hidden="true" />
      <Header />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  );
}
