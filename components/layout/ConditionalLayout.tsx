"use client";
import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin"))
    return <div className="min-h-screen bg-gray-50">{children}</div>;
  // The real-estate experience carries its own navigation and footer (ported design).
  if (pathname === "/real-estate")
    return (
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
    );
  return (
    <div className="public-site">
      <Header />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
