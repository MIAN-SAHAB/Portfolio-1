"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { X, Send } from "lucide-react";

interface HireMePopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HireMePopup({ isOpen, onClose }: HireMePopupProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success">("idle");

  useLayoutEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const tl = gsap.timeline();
      if (overlayRef.current && modalRef.current) {
        tl.to(overlayRef.current, { opacity: 1, duration: 0.3 })
          .to(modalRef.current, { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" }, "-=0.1");
      }
    } else {
      document.body.style.overflow = "auto";
      if (modalRef.current && overlayRef.current) {
        gsap.to(modalRef.current, { scale: 0.9, opacity: 0, y: 20, duration: 0.3 });
        gsap.to(overlayRef.current, { opacity: 0, duration: 0.3 });
      }
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, subject: "Hire Me Popup" }),
      });

      if (response.ok) {
        setFormStatus("success");
        setTimeout(() => {
          onClose();
          setFormStatus("idle");
        }, 2000);
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error(error);
      setFormStatus("idle");
      alert("Failed to send message. Please try again later.");
    }
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-dark/90 backdrop-blur-sm opacity-0 pointer-events-none"
      style={{
        visibility: isOpen ? "visible" : "hidden",
        pointerEvents: isOpen ? "auto" : "none"
      }}
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="bg-brand-teal/20 border border-brand-teal-light/30 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row opacity-0 scale-90 translate-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Side: Info */}
        <div className="md:w-1/3 bg-brand-teal/40 p-8 flex flex-col items-center text-center">
          <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-brand-teal mb-6">
             <div className="absolute inset-0 bg-brand-teal-light flex items-center justify-center text-brand-dark font-bold text-4xl">HD</div>
             {/* Replace with <Image src="/placeholder-headshot.jpg" fill alt="Hamza Daniyal" /> */}
          </div>
          <h3 className="text-2xl font-bold mb-2">Hamza Daniyal</h3>
          <p className="text-brand-grey/70 text-sm mb-6 leading-relaxed">
            Full Stack Developer with 7+ years of experience crafting high-performance web applications and creative digital experiences.
          </p>
          <div className="space-y-2 text-left w-full">
             <p className="text-xs font-semibold text-brand-teal-light uppercase">Contact Details</p>
             <p className="text-sm">+92 (333) 230-3315</p>
             <p className="text-sm">contact@hamzadaniyal.com</p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="md:w-2/3 p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-brand-grey/50 hover:text-brand-grey transition-colors"
          >
            <X size={24} />
          </button>

          <h2 className="text-3xl font-bold mb-6">Let&apos;s Work Together</h2>

          {formStatus === "success" ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
               <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4">
                  <Send className="text-white" />
               </div>
               <h3 className="text-2xl font-bold">Message Sent!</h3>
               <p className="text-brand-grey/70">I&apos;ll get back to you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-brand-grey/60">Name</label>
                  <input required name="name" type="text" className="w-full bg-brand-dark/50 border border-brand-teal/30 rounded-lg p-3 outline-none focus:border-brand-teal-light transition-all" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-brand-grey/60">Phone</label>
                  <input required name="phone" type="tel" className="w-full bg-brand-dark/50 border border-brand-teal/30 rounded-lg p-3 outline-none focus:border-brand-teal-light transition-all" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-brand-grey/60">Email</label>
                <input required name="email" type="email" className="w-full bg-brand-dark/50 border border-brand-teal/30 rounded-lg p-3 outline-none focus:border-brand-teal-light transition-all" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-brand-grey/60">Message</label>
                <textarea required name="message" rows={4} className="w-full bg-brand-dark/50 border border-brand-teal/30 rounded-lg p-3 outline-none focus:border-brand-teal-light transition-all resize-none"></textarea>
              </div>
              <button
                disabled={formStatus === "sending"}
                type="submit"
                className="w-full bg-brand-teal hover:bg-brand-teal-light text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 group"
              >
                {formStatus === "sending" ? "Sending..." : (
                  <>
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
