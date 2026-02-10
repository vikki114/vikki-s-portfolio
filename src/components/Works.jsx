import React, { useEffect, useRef, useState } from "react";
import SectionWrapper from "../hoc/SectionWrapper";
import { projects } from "../constants";

const gradients = [
  "from-violet-600 via-purple-600 to-indigo-600",
  "from-emerald-500 via-teal-500 to-cyan-500",
  "from-orange-500 via-pink-500 to-rose-500",
];

const ProjectCard = ({ name, description, tags, source_code_link, index }) => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`bg-card rounded-2xl overflow-hidden w-full sm:w-[360px] glow-border card-hover group transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`} style={{ transitionDelay: `${index * 150}ms` }}>
      <div className="relative w-full h-[200px] overflow-hidden">
        <div className={`w-full h-full bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center transition-transform duration-500 group-hover:scale-110`}>
          <span className="text-white/20 font-black text-[80px] select-none">{name.charAt(0)}</span>
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
          <a href={source_code_link} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-accent transition-all duration-300 border border-white/20 hover:scale-110" title="View Source Code">
            {/* GitHub SVG icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
          </a>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-white font-bold text-[20px] group-hover:text-accent transition-colors duration-300">{name}</h3>
        <p className="mt-3 text-secondary text-[14px] leading-[22px]">{description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={`${name}-${tag.name}`} className={`text-[12px] font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 ${tag.color}`}>{tag.name}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Works = () => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <div ref={ref} className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <p className="section-subtext">Things I've built</p>
        <h2 className="section-heading mt-2">Projects<span className="text-accent">.</span></h2>
      </div>
      <p className={`mt-4 text-secondary text-[16px] max-w-3xl leading-[28px] transition-all duration-700 delay-200 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        Here are a few projects I've enjoyed working on. Each one taught me something new — feel free to check out the source code.
      </p>
      <div className="mt-10 sm:mt-16 flex flex-col sm:flex-row sm:flex-wrap gap-6 sm:gap-8 items-center sm:justify-center">
        {projects.map((project, index) => (
          <ProjectCard key={index} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");