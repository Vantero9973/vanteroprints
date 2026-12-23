import "@fontsource/shippori-mincho/latin-400.css";
import "@fontsource/shippori-mincho/latin-600.css";
import "@fontsource/shippori-mincho/japanese-600.css";
import "@fontsource/zen-kaku-gothic-new/latin-400.css";
import "@fontsource/zen-kaku-gothic-new/latin-500.css";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { CartProvider } from "@/context/CartContext";
import FloatingCartButton from "@/components/CartButton";
import { Analytics } from "@vercel/analytics/next";

// Colours the phone's status bar / browser chrome to match the page, and lets
// the header extend under the notch so page content never shows above it.
export const viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e9e6dc" },
    { media: "(prefers-color-scheme: dark)", color: "#18202e" },
  ],
};

export const metadata = {
  title: {
    default: "vanteroprints",
    template: "%s | vanteroprints",
  },
  description:
    "Japanese woodblock prints, carved and printed by hand, plus a monthly print club.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="text-text-primary font-body min-h-screen">
        <CartProvider>
          <Navigation />
          <CartDrawer />
          <FloatingCartButton />
          <main>{children}</main>
          <Footer />
        </CartProvider>
        <Analytics />
      </body>
    </html>
  );
}
