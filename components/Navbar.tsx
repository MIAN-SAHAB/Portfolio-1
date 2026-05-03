"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import HireMePopup from "./HireMePopup";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showHireMe, setShowHireMe] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
          scrolled ? "bg-brand-dark/80 backdrop-blur-md border-b border-brand-teal/20 py-3" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Hamza Daniyal Logo" width={40} height={40} className="w-auto h-10" />
            <span className="font-bold text-xl tracking-tighter text-brand-grey">HAMZA</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-brand-grey/80 hover:text-brand-grey transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => setShowHireMe(true)}
              className="bg-brand-teal hover:bg-brand-teal-light text-white px-5 py-2 rounded-full text-sm font-semibold transition-all"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-brand-grey" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="fixed inset-0 top-[72px] bg-brand-dark z-40 md:hidden flex flex-col items-center justify-center gap-8 animate-in fade-in slide-in-from-top-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-bold text-brand-grey"
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => {
                setIsOpen(false);
                setShowHireMe(true);
              }}
              className="bg-brand-teal text-white px-8 py-3 rounded-full text-lg font-bold"
            >
              Hire Me
            </button>
          </div>
        )}
      </nav>

      <HireMePopup isOpen={showHireMe} onClose={() => setShowHireMe(false)} />
    </>
  );
}
