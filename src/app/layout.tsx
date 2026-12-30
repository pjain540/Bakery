import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { GlobalOverlays } from "@/components/GlobalOverlays";

export const metadata: Metadata = {
  title: "Crème & Crust | Luxury Patisserie & Indian Fusion Bakery",
  description:
    "Handcrafted French patisserie meets heirloom Indian flavours. Bespoke celebration cakes, Indian fusion desserts, luxury gift hampers & artisanal chocolates.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FFF8EF] text-[#38231E]">
        <StoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <GlobalOverlays />
        </StoreProvider>
      </body>
    </html>
  );
}
