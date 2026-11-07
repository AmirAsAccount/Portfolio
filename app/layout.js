import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import TransitionProvider from "@/components/TransitionProvider";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata = {
  title: { default: "amir.a.account", template: "%s | amir.a.account" },
  description:
    "Amir Abdulkadir: Computer Science at Northwestern, focused on systems and security.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={cormorant.variable}>
      <body>
        <TransitionProvider>
          <Nav />
          <main className="page">{children}</main>
          <Footer />
        </TransitionProvider>
      </body>
    </html>
  );
}
