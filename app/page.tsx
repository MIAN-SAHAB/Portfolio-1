"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Code, Layout, Server, Sparkles } from "lucide-react";
import Link from "next/link";

const skills = [
  { name: "Next JS", icon: <Layout className="w-6 h-6" /> },
  { name: "React", icon: <Code className="w-6 h-6" /> },
  { name: "Laravel", icon: <Server className="w-6 h-6" /> },
  { name: "GSAP", icon: <Sparkles className="w-6 h-6" /> },
  { name: "TypeScript", icon: <Code className="w-6 h-6" /> },
  { name: "MySQL", icon: <Server className="w-6 h-6" /> },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(".hero-text",
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power4.out", delay: 0.5 }
    );

    tl.fromTo(".hero-btn",
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" },
      "-=0.4"
    );

    gsap.from(".skill-card", {
      scrollTrigger: {
        trigger: ".skills-section",
        start: "top 80%",
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out"
    });
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="max-w-5xl mx-auto text-center z-10">
          <div className="hero-text mb-6 inline-block px-4 py-1.5 rounded-full border border-brand-teal/30 bg-brand-teal/10 backdrop-blur-sm text-brand-teal-light text-sm font-semibold tracking-wider uppercase">
            Full Stack Developer & GSAP Specialist
          </div>
          <h1 ref={textRef} className="hero-text text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter">
            CRAFTING <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal-light to-brand-grey">DIGITAL</span><br />
            EXPERIENCES
          </h1>
          <p className="hero-text text-xl md:text-2xl text-brand-grey/60 max-w-2xl mx-auto mb-12 font-medium">
            Building high-performance, visually stunning web applications with precision and passion.
            7+ years of experience in turning ideas into reality.
          </p>
          <div className="hero-btn flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/projects" className="group bg-brand-teal text-white px-8 py-4 rounded-full text-lg font-bold flex items-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-brand-teal/20">
              View My Work
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/contact" className="text-brand-grey font-bold text-lg hover:text-brand-teal-light transition-colors">
              Get in touch
            </Link>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-teal/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      </section>

      {/* Skills / Tech Stack Section */}
      <section className="skills-section py-24 px-6 relative overflow-hidden bg-brand-dark/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-brand-teal-light uppercase tracking-widest mb-4">Core Expertise</h2>
              <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">THE TOOLKIT I USE TO <span className="text-brand-teal-light">BUILD THE FUTURE</span>.</h3>
            </div>
            <p className="text-brand-grey/50 text-lg md:text-right max-w-sm">
              From robust backend logic with Laravel to fluid, animated interfaces with Next.js and GSAP.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {skills.map((skill, i) => (
              <div key={i} className="skill-card group p-8 rounded-2xl border border-brand-teal/10 bg-brand-teal/5 hover:bg-brand-teal/10 hover:border-brand-teal/30 transition-all duration-500 flex flex-col items-center text-center gap-4">
                <div className="p-4 rounded-xl bg-brand-teal/20 text-brand-teal-light group-hover:scale-110 group-hover:bg-brand-teal transition-all duration-500 group-hover:text-white">
                  {skill.icon}
                </div>
                <span className="font-bold text-brand-grey/80 group-hover:text-brand-grey">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-brand-teal/5">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
               <div className="text-6xl md:text-8xl font-black text-brand-teal mb-4">7+</div>
               <p className="text-xl font-bold text-brand-grey/60 uppercase tracking-widest">Years Experience</p>
            </div>
            <div className="text-center border-y md:border-y-0 md:border-x border-brand-teal/20 py-12 md:py-0">
               <div className="text-6xl md:text-8xl font-black text-brand-teal mb-4">50+</div>
               <p className="text-xl font-bold text-brand-grey/60 uppercase tracking-widest">Projects Completed</p>
            </div>
            <div className="text-center">
               <div className="text-6xl md:text-8xl font-black text-brand-teal mb-4">100%</div>
               <p className="text-xl font-bold text-brand-grey/60 uppercase tracking-widest">Client Satisfaction</p>
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
         <div className="max-w-5xl mx-auto bg-gradient-to-br from-brand-teal to-brand-dark p-12 md:p-24 rounded-[3rem] relative overflow-hidden text-center">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10 leading-tight">READY TO START YOUR NEXT <span className="text-brand-teal-light">BIG PROJECT?</span></h2>
            <p className="text-xl text-brand-grey/80 mb-12 max-w-xl mx-auto relative z-10">
               Let&apos;s collaborate to build something extraordinary. I&apos;m currently available for freelance projects and full-time opportunities.
            </p>
            <Link href="/contact" className="inline-flex relative z-10 bg-white text-brand-dark px-10 py-5 rounded-full text-xl font-black hover:scale-105 active:scale-95 transition-all shadow-2xl">
               Get Started Today
            </Link>
         </div>
      </section>
    </div>
  );
}
