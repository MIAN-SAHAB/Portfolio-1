"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ExternalLink, Layers } from "lucide-react";

const projects = [
  {
    title: "ESL Management System",
    description: "A comprehensive management solution built with Laravel and React for streamlined educational operations.",
    tech: ["Laravel", "React", "MySQL", "Tailwind CSS"],
    image: "/project-placeholder.jpg",
    category: "Web Application",
  },
  {
    title: "TouchPoint",
    description: "A highly customized WordPress solution focusing on user engagement and seamless content management.",
    tech: ["WordPress", "PHP", "JavaScript", "CSS"],
    image: "/project-placeholder.jpg",
    category: "CMS Development",
  },
  {
    title: "PCBPathways",
    description: "Digital platform for electronic engineering resources and pathfinding in PCB design.",
    tech: ["WordPress", "UI/UX", "SEO"],
    image: "/project-placeholder.jpg",
    category: "Portfolio Website",
  },
  {
    title: "Haprow",
    description: "Clean, professional corporate identity and website built on the WordPress ecosystem.",
    tech: ["WordPress", "Theme Customization", "Performance"],
    image: "/project-placeholder.jpg",
    category: "Corporate Site",
  },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".project-card");

    cards.forEach((card) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      // Parallax effect on image
      const img = card.querySelector(".project-img");
      gsap.to(img, {
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
        y: -40,
        ease: "none",
      });
    });
  }, []);

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto" ref={containerRef}>
        <header className="mb-24">
          <h1 className="text-sm font-bold text-brand-teal-light uppercase tracking-[0.3em] mb-4">Selected Portfolio</h1>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-tight">
             FEATURED <br />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal-light to-brand-grey">PROJECTS</span>.
          </h2>
          <p className="text-brand-grey/60 text-xl max-w-2xl leading-relaxed">
            A curated selection of my recent work, showcasing a blend of robust backend systems and fluid frontend experiences.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {projects.map((project, index) => (
            <div key={index} className="project-card group">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-brand-teal/10 border border-brand-teal/20 mb-8">
                 {/* This would be an Image component in a real scenario */}
                 <div className="project-img absolute inset-0 flex items-center justify-center text-brand-teal/30 font-black text-4xl">
                    {project.title.split(' ')[0]}
                 </div>
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <div className="flex gap-4">
                       <button className="bg-white text-brand-dark p-4 rounded-full hover:scale-110 transition-transform">
                          <ExternalLink size={24} />
                       </button>
                    </div>
                 </div>
              </div>

              <div className="flex items-center gap-3 mb-4">
                 <span className="text-xs font-bold uppercase tracking-widest text-brand-teal-light px-3 py-1 bg-brand-teal/20 rounded-full">
                    {project.category}
                 </span>
              </div>

              <h3 className="text-3xl font-bold mb-4 group-hover:text-brand-teal-light transition-colors">{project.title}</h3>
              <p className="text-brand-grey/60 text-lg mb-8 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs font-semibold text-brand-grey/40 border border-brand-grey/10 px-3 py-1 rounded-md">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <section className="mt-32 p-12 md:p-24 bg-brand-teal/5 border border-brand-teal/10 rounded-[3rem] text-center">
           <Layers className="w-16 h-16 text-brand-teal-light mx-auto mb-8 animate-bounce" />
           <h3 className="text-3xl md:text-5xl font-bold mb-6">Need a custom solution?</h3>
           <p className="text-brand-grey/60 text-xl max-w-2xl mx-auto mb-12">
             Whether it&apos;s a complex web app or a high-converting landing page, I have the expertise to bring your vision to life.
           </p>
           <button className="bg-brand-teal hover:bg-brand-teal-light text-white px-10 py-4 rounded-full font-bold transition-all hover:scale-105">
              Let&apos;s Talk Projects
           </button>
        </section>
      </div>
    </div>
  );
}
