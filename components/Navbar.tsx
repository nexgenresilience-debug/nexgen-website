"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close drawer when route changes
  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-18">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-tight select-none">
          <span
            className="text-xl font-extrabold tracking-wide"
            style={{ color: "#0D1B4B" }}
          >
            NEXGEN
          </span>
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: "#A8C800" }}
          >
            Resilience Consulting
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md ${
                    isActive
                      ? "text-[#0D1B4B]"
                      : "text-gray-600 hover:text-[#0D1B4B]"
                  }`}
                >
                  {link.label}
                  {/* Lime green active underline */}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                      style={{ backgroundColor: "#A8C800" }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden lg:inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:opacity-90 hover:shadow-md"
          style={{ backgroundColor: "#A8C800", color: "#0D1B4B" }}
        >
          Get In Touch
        </Link>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-md text-gray-600 hover:text-[#0D1B4B] focus:outline-none focus:ring-2 focus:ring-[#A8C800]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile slide-in drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className="px-4 pb-6 pt-2 space-y-1 border-t"
          style={{ borderColor: "#f0f0f0" }}
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#0D1B4B] text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {isActive && (
                  <span
                    className="w-1 h-5 rounded-full mr-3 flex-shrink-0"
                    style={{ backgroundColor: "#A8C800" }}
                  />
                )}
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/contact"
              className="block w-full text-center px-5 py-3 rounded-full text-sm font-semibold"
              style={{ backgroundColor: "#A8C800", color: "#0D1B4B" }}
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
