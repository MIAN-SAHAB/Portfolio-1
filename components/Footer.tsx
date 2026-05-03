"use client";

import Link from "next/link";
import Image from "next/image";
import { Linkedin, Mail, Phone, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark/50 border-t border-brand-teal/20 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Image src="/logo.png" alt="Logo" width={32} height={32} />
              <span className="font-bold text-xl tracking-tighter text-brand-grey">HAMZA DANIYAL</span>
            </Link>
            <p className="text-brand-grey/60 max-w-sm mb-6 leading-relaxed">
              Specializing in building high-performance web applications with Next.js, Laravel, and React.
              Bringing 7+ years of experience in turning complex problems into elegant digital solutions.
            </p>
            <div className="flex gap-4">
               <a href="https://www.linkedin.com/in/hamza-daniyal/" target="_blank" rel="noopener noreferrer" className="p-2 bg-brand-teal/20 rounded-full hover:bg-brand-teal transition-colors">
                  <Linkedin size={20} />
               </a>
               <a href="mailto:contact@hamzadaniyal.com" className="p-2 bg-brand-teal/20 rounded-full hover:bg-brand-teal transition-colors">
                  <Mail size={20} />
               </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-brand-grey mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-brand-grey/60 hover:text-brand-teal-light transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-brand-grey/60 hover:text-brand-teal-light transition-colors">About</Link></li>
              <li><Link href="/projects" className="text-brand-grey/60 hover:text-brand-teal-light transition-colors">Projects</Link></li>
              <li><Link href="/contact" className="text-brand-grey/60 hover:text-brand-teal-light transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-brand-grey mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-brand-grey/60">
                <Phone size={18} className="text-brand-teal-light" />
                <span>+92 (333) 230-3315</span>
              </li>
              <li className="flex items-center gap-3 text-brand-grey/60">
                <Mail size={18} className="text-brand-teal-light" />
                <span>contact@hamzadaniyal.com</span>
              </li>
              <li className="flex items-center gap-3 text-brand-grey/60">
                <ExternalLink size={18} className="text-brand-teal-light" />
                <span>Karachi, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-teal/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-grey/40">
          <p>© {currentYear} Hamza Daniyal. All rights reserved.</p>
          <div className="flex gap-8">
             <Link href="#" className="hover:text-brand-grey transition-colors">Privacy Policy</Link>
             <Link href="#" className="hover:text-brand-grey transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
