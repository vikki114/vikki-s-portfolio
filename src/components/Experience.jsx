import React, { useEffect, useRef, useState } from "react";
import SectionWrapper from "../hoc/SectionWrapper";
import { experiences } from "../constants";

const ExperienceCard = ({ experience, index }) => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative flex gap-4 sm:gap-8 transition-all duration-700 ${vis ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`} style={{ transitionDelay: `${index * 200}ms` }}>
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-accent shadow-glow z-10 mt-1.5" />
        <div className="w-[2px] flex-1 bg-gradient-to-b from-accent/60 to-transparent" />
      </div>
      <div className="bg-card rounded-2xl p-4 sm:p-8 mb-8 sm:mb-10 flex-1 min-w-0 glow-border card-hover group">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-white text-[17px] sm:text-[22px] font-bold group-hover:text-accent transition-colors duration-300">{experience.title}</h3>
            <p className="text-accent/80 text-[13px] sm:text-[15px] font-semibold mt-1">{experience.company_name}</p>
          </div>
          <span className="text-secondary/60 text-[12px] sm:text-[13px] font-medium bg-accent/5 px-2.5 sm:px-3 py-1 rounded-full border border-accent/10 whitespace-nowrap self-start">{experience.date}</span>
        </div>
        <ul className="mt-5 space-y-3">
          {experience.points.map((point, i) => (
            <li key={i} className="text-secondary text-[14px] leading-[24px] flex gap-3">
              <span className="text-accent mt-1.5 text-[8px]">●</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Experience = () => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <div ref={ref} className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <p className="section-subtext">Where I've worked</p>
        <h2 className="section-heading mt-2">Experience<span className="text-accent">.</span></h2>
      </div>
      <div className="mt-16 flex flex-col">
        {experiences.map((experience, index) => (
          <ExperienceCard key={index} experience={experience} index={index} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");