"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { Mail, Phone, MapPin, Linkedin, Send, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success">("idle");

  useEffect(() => {
    gsap.from(".reveal-contact", {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power4.out",
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setFormStatus("success");
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error(error);
      setFormStatus("idle");
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <h1 className="reveal-contact text-sm font-bold text-brand-teal-light uppercase tracking-[0.3em] mb-4">Get in touch</h1>
          <h2 className="reveal-contact text-5xl md:text-8xl font-black tracking-tighter leading-tight mb-8">
            LET&apos;S CREATE <br />
            <span className="text-brand-teal-light italic">SOMETHING NEW</span>.
          </h2>
          <p className="reveal-contact text-brand-grey/60 text-xl max-w-2xl leading-relaxed">
            Have a project in mind or just want to say hi? I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="reveal-contact">
              <h3 className="text-xs font-bold text-brand-teal-light uppercase mb-6 tracking-widest">Contact Details</h3>
              <div className="space-y-6">
                <a href="mailto:contact@hamzadaniyal.com" className="group flex items-center gap-6">
                   <div className="p-4 bg-brand-teal/20 rounded-2xl text-brand-teal-light group-hover:bg-brand-teal group-hover:text-white transition-all">
                      <Mail size={24} />
                   </div>
                   <div>
                      <p className="text-sm text-brand-grey/40 mb-1">Email me at</p>
                      <p className="text-2xl font-bold text-brand-grey group-hover:text-brand-teal-light transition-colors">contact@hamzadaniyal.com</p>
                   </div>
                </a>
                <a href="tel:+923332303315" className="group flex items-center gap-6">
                   <div className="p-4 bg-brand-teal/20 rounded-2xl text-brand-teal-light group-hover:bg-brand-teal group-hover:text-white transition-all">
                      <Phone size={24} />
                   </div>
                   <div>
                      <p className="text-sm text-brand-grey/40 mb-1">Call me at</p>
                      <p className="text-2xl font-bold text-brand-grey group-hover:text-brand-teal-light transition-colors">+92 (333) 230-3315</p>
                   </div>
                </a>
              </div>
            </div>

            <div className="reveal-contact pt-8">
               <h3 className="text-xs font-bold text-brand-teal-light uppercase mb-6 tracking-widest">Socials</h3>
               <div className="flex gap-4">
                  <a href="https://www.linkedin.com/in/hamza-daniyal/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-4 bg-brand-teal/10 hover:bg-brand-teal/30 rounded-2xl transition-all group">
                     <Linkedin className="text-brand-teal-light" />
                     <span className="font-bold">LinkedIn</span>
                     <ArrowUpRight size={16} className="text-brand-grey/30 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
               </div>
            </div>

            <div className="reveal-contact pt-8 p-8 bg-brand-teal/5 rounded-[2rem] border border-brand-teal/10">
               <div className="flex items-center gap-4 mb-4">
                  <MapPin className="text-brand-teal-light" />
                  <span className="font-bold text-xl">Current Location</span>
               </div>
               <p className="text-brand-grey/60 text-lg">Karachi, Pakistan (GMT +5)</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="reveal-contact bg-brand-teal/10 p-8 md:p-12 rounded-[3rem] border border-brand-teal/20">
             {formStatus === "success" ? (
               <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20">
                  <div className="w-20 h-20 bg-brand-teal rounded-full flex items-center justify-center shadow-2xl shadow-brand-teal/40">
                     <Send className="text-white w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold">Message Received!</h3>
                  <p className="text-brand-grey/60 text-lg">Thank you for reaching out. I&apos;ll get back to you within 24 hours.</p>
                  <button onClick={() => setFormStatus("idle")} className="text-brand-teal-light font-bold hover:underline">Send another message</button>
               </div>
             ) : (
               <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-grey/60">Your Name</label>
                      <input required name="name" type="text" placeholder="John Doe" className="w-full bg-brand-dark/50 border border-brand-teal/20 rounded-2xl p-4 outline-none focus:border-brand-teal-light transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-grey/60">Email Address</label>
                      <input required name="email" type="email" placeholder="john@example.com" className="w-full bg-brand-dark/50 border border-brand-teal/20 rounded-2xl p-4 outline-none focus:border-brand-teal-light transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-grey/60">Subject</label>
                    <input required name="subject" type="text" placeholder="Project Inquiry" className="w-full bg-brand-dark/50 border border-brand-teal/20 rounded-2xl p-4 outline-none focus:border-brand-teal-light transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-grey/60">Message</label>
                    <textarea required name="message" rows={6} placeholder="Tell me about your project..." className="w-full bg-brand-dark/50 border border-brand-teal/20 rounded-2xl p-4 outline-none focus:border-brand-teal-light transition-all resize-none"></textarea>
                  </div>
                  <button
                    disabled={formStatus === "sending"}
                    type="submit"
                    className="w-full bg-brand-teal hover:bg-brand-teal-light text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-brand-teal/20 flex items-center justify-center gap-3 group disabled:opacity-50"
                  >
                    {formStatus === "sending" ? "Sending Message..." : (
                      <>
                        Send Message
                        <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
               </form>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
