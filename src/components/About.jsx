import React, { useEffect, useRef, useState } from "react";
import SectionWrapper from "../hoc/SectionWrapper";
import { services } from "../constants";

const emojiMap = {
  "MERN Stack Developer": "🌐",
  "3D Artist (Blender)": "🎨",
  "UI/UX Designer": "✨",
  "iOS Developer": "📱",
};

const ServiceCard = ({ title, index }) => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`w-full transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`} style={{ transitionDelay: `${index * 150}ms` }}>
      <div className="w-full p-[1px] rounded-[20px] green-pink-gradient">
        <div className="bg-tertiary rounded-[20px] py-6 px-8 min-h-[280px] flex justify-evenly items-center flex-col card-hover glow-border group cursor-default">
          <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center text-4xl group-hover:scale-110 group-hover:bg-accent/20 transition-all duration-300">
            {emojiMap[title] || "💻"}
          </div>
          <h3 className="text-white text-[18px] font-bold text-center mt-4 group-hover:text-accent transition-colors duration-300">{title}</h3>
        </div>
      </div>
    </div>
  );
};

const About = () => {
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
        <p className="section-subtext">A bit about me</p>
        <h2 className="section-heading mt-2">Who I Am<span className="text-accent">.</span></h2>
      </div>
      <p className={`mt-6 text-secondary text-[16px] sm:text-[17px] max-w-3xl leading-[30px] transition-all duration-700 delay-200 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        I am a dedicated Computer Science Engineer driven by a commitment to building robust, user-centric digital solutions. With expertise spanning scalable backend architecture, responsive frontend interfaces, and interactive 3D web graphics, I deliver comprehensive products—from database design to the final pixel. My focus lies in leveraging the <span className="text-accent font-semibold">MERN stack</span> and <span className="text-accent font-semibold">Three.js</span> to create seamless, modern web experiences.
      </p>
      <div className="mt-12 sm:mt-16 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");