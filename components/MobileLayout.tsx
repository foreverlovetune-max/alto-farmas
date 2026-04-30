"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { usePathname } from "next/navigation";

export default function MobileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideFooterNav = pathname === "/checkout" || pathname === "/order-success" || pathname === "/cart";

  return (
    <div className="min-h-screen bg-[#333333] flex justify-center w-full">
      <main className="w-full max-w-[480px] bg-[#001C71] relative shadow-2xl overflow-x-hidden flex flex-col font-sans min-h-screen">
        <Header />
        
        {/* Main Content Area */}
        <div className="bg-white rounded-t-[32px] pt-4 flex-1 shadow-[0_-8px_20px_rgba(0,0,0,0.15)] relative z-10 pb-[100px]">
          {children}
          
          {/* Footer background transition */}
          {!hideFooterNav && <div className="h-[2px] bg-[#F6F8FB]"></div>}
        </div>

        {!hideFooterNav && (
          <>
            <Footer />
            <BottomNav />
          </>
        )}
      </main>
    </div>
  );
}
