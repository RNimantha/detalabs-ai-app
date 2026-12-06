"use client";
import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChristmasEffects from "@/components/layout/ChristmasEffects";
export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin"))
    return <div className="min-h-screen bg-gray-50">{children}</div>;
  return (
    <div className="public-site">
      <ChristmasEffects />
      <Header />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
