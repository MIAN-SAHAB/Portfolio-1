"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { Briefcase, GraduationCap, Globe, Code2 } from "lucide-react";

const experience = [
  {
    company: "Cloud Nine Webbers",
    role: "Full Stack Developer",
    period: "2025 - Current",
    description: "Leading development of scalable web solutions using Next.js and Laravel.",
  },
  {
    company: "Envision Technologies",
    role: "Senior Web Developer",
    period: "2024 - 2025",
    description: "Architected modern web architectures and focused on performance optimization.",
  },
  {
    company: "PureTech Innovations",
    role: "Web Developer",
    period: "2023 - 2024",
    description: "Developed interactive user interfaces and integrated complex backend systems.",
  },
  {
    company: "CartzLink",
    role: "Web Developer",
    period: "2018 - 2023",
    description: "Started professional journey, building e-commerce and management systems.",
  },
];

export default function About() {
  useEffect(() => {
    gsap.from(".reveal-text", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power4.out",
    });

    gsap.from(".timeline-item", {
      scrollTrigger: {
        trigger: ".timeline-container",
        start: "top 80%",
      },
      x: -50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
    });
  }, []);

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Intro Section */}
        <section className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="reveal-text text-5xl md:text-7xl font-black mb-8 tracking-tighter">
                PASSIONATE ABOUT <br />
                <span className="text-brand-teal-light">CRAFTING CODE</span>.
              </h1>
              <div className="reveal-text space-y-6 text-brand-grey/70 text-lg leading-relaxed">
                <p>
                  My name is Hamza Daniyal, and I am a Full Stack Developer based in Pakistan. With over 7 years of professional experience, I have dedicated my career to building high-performance web applications that combine technical excellence with seamless user experiences.
                </p>
                <p>
                  My journey began in 2018, and since then, I have worked with a diverse range of technologies, including Laravel, React, Next.js, and GSAP. I believe that every line of code should serve a purpose, and I strive to create solutions that are not only functional but also scalable and maintainable.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center gap-2 px-4 py-2 bg-brand-teal/20 rounded-full text-sm font-semibold text-brand-teal-light border border-brand-teal/30">
                    <Globe size={16} /> Available Worldwide
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-brand-teal/20 rounded-full text-sm font-semibold text-brand-teal-light border border-brand-teal/30">
                    <Code2 size={16} /> 7+ Years Exp
                  </div>
                </div>
              </div>
            </div>
            <div className="reveal-text relative aspect-square">
               <div className="absolute inset-0 bg-brand-teal rounded-[3rem] rotate-3 opacity-20 animate-pulse"></div>
               <div className="absolute inset-0 bg-brand-teal-light/20 rounded-[3rem] -rotate-3 border border-brand-teal/50 backdrop-blur-xl flex items-center justify-center text-8xl font-black text-brand-teal">
                  HD
               </div>
               {/* Replace with actual image */}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="mb-32">
           <div className="flex items-center gap-4 mb-12">
              <div className="p-3 bg-brand-teal rounded-2xl text-white">
                 <GraduationCap size={32} />
              </div>
              <h2 className="text-4xl font-bold tracking-tighter">EDUCATION</h2>
           </div>
           <div className="p-8 md:p-12 bg-brand-teal/5 border border-brand-teal/20 rounded-[2rem]">
              <h3 className="text-2xl font-bold mb-2">Aptech Computer Education</h3>
              <p className="text-brand-teal-light font-bold mb-4">3 Years Diploma in Software Engineering</p>
              <p className="text-brand-grey/60 text-lg max-w-3xl">
                 Comprehensive training in computer science fundamentals, software development methodologies, and full stack web technologies. This foundation launched my professional career in the tech industry.
              </p>
           </div>
        </section>

        {/* Experience Timeline */}
        <section className="timeline-container">
           <div className="flex items-center gap-4 mb-16">
              <div className="p-3 bg-brand-teal rounded-2xl text-white">
                 <Briefcase size={32} />
              </div>
              <h2 className="text-4xl font-bold tracking-tighter">WORK EXPERIENCE</h2>
           </div>

           <div className="relative border-l-2 border-brand-teal/30 ml-4 md:ml-8 space-y-16 pb-8">
              {experience.map((item, index) => (
                <div key={index} className="timeline-item relative pl-8 md:pl-12">
                  <div className="absolute top-0 left-0 -translate-x-[calc(50%+1px)] w-6 h-6 bg-brand-teal rounded-full border-4 border-brand-dark shadow-[0_0_0_4px_rgba(13,59,60,0.2)]"></div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <h3 className="text-2xl font-black text-brand-grey">{item.company}</h3>
                    <span className="px-4 py-1 bg-brand-teal/20 text-brand-teal-light rounded-full text-sm font-bold border border-brand-teal/30 w-fit">
                      {item.period}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-brand-teal-light mb-4">{item.role}</h4>
                  <p className="text-brand-grey/60 text-lg max-w-2xl leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
}
