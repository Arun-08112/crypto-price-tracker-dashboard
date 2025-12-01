import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Crypto Tracker",
  description: "Crypto price tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.className}`}>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-all">
        {children}
      </body>
    </html>
  );
}
