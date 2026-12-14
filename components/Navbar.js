"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar({ links }) {
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <header className="w-full border-b border-[#483A23]/40 dark:border-[#FAF7C7]/20">
      <nav className="max-w-6xl mx-auto px-6 py-5 relative flex items-center justify-center">
        {/* Centered Nav Links */}
        <ul className="flex items-center gap-8 sm:gap-14 text-base sm:text-lg">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`pb-1 transition-all ${
                    isActive
                      ? "border-b-2 border-[#483A23] dark:border-[#FAF7C7] font-medium"
                      : "hover:opacity-75"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Sun / Moon Toggle Button on Far Right */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="absolute right-6 w-10 h-10 rounded-full bg-white/60 dark:bg-stone-800 flex items-center justify-center shadow-sm hover:scale-105 transition"
        >
          {darkMode ? (
            <span className="text-lg">🌙</span>
          ) : (
            <svg
              className="w-6 h-6 text-[#E5A93B]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="5" />
              <path
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
              />
            </svg>
          )}
        </button>
      </nav>
    </header>
  );
}