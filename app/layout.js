import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["600", "700", "800"],
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Ceejay | Personal Portfolio",
  description: "Frontend Developer & Designer crafting delicate digital blooms",
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contacts" },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${lora.variable}`}>
      <body className="min-h-screen flex flex-col bg-sunlight-gradient text-[#483A23] dark:text-[#FAF7C7] transition-colors duration-300">
        <Navbar links={navLinks} />
        <main className="flex-grow max-w-5xl w-full mx-auto px-6 sm:px-10 py-10 flex flex-col justify-center">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}