import React, { useEffect, useRef, useState } from "react";
import SectionWrapper from "../hoc/SectionWrapper";
import { education, certifications } from "../constants";

const Education = () => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, []);

    return (
        <div ref={ref}>
            <div className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <p className="section-subtext">Where I studied</p>
                <h2 className="section-heading mt-2">Education<span className="text-accent">.</span></h2>
            </div>

            <div className="mt-12 flex flex-col gap-6">
                {education.map((edu, i) => (
                    <div key={i} className={`bg-card rounded-2xl p-4 sm:p-8 glow-border card-hover group transition-all duration-700 delay-200 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div className="flex-1">
                                <h3 className="text-white text-[17px] sm:text-[20px] font-bold group-hover:text-accent transition-colors duration-300">{edu.degree}</h3>
                                <p className="text-accent/80 text-[15px] font-semibold mt-1">{edu.institution}</p>
                                <p className="text-secondary/60 text-[13px] mt-1">{edu.affiliation}</p>
                                <div className="flex flex-wrap gap-4 mt-4">
                                    <span className="flex items-center gap-1.5 text-secondary text-[13px]">📍 {edu.location}</span>
                                    <span className="flex items-center gap-1.5 text-secondary text-[13px]">📅 {edu.period}</span>
                                </div>
                            </div>
                            <div className="sm:text-right">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent/10 border border-accent/20">
                                    <span className="text-accent">🏆</span>
                                    <span className="text-white font-bold text-[16px]">CGPA: {edu.cgpa}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Certifications */}
            <div className={`mt-20 transition-all duration-700 delay-300 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <p className="section-subtext">Things I've earned</p>
                <h2 className="section-heading mt-2">Certifications<span className="text-accent">.</span></h2>
            </div>

            <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {certifications.map((cert, i) => (
                    <div key={i} className={`bg-card rounded-2xl p-5 sm:p-6 glow-border card-hover group flex flex-col transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${400 + i * 100}ms` }}>
                        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300 text-xl">🏅</div>
                        <h3 className="text-white text-[16px] font-bold group-hover:text-accent transition-colors duration-300 leading-snug">{cert.title}</h3>
                        <p className="text-accent/70 text-[13px] font-medium mt-2">{cert.issuer}</p>
                        <p className="text-secondary text-[13px] mt-3 leading-relaxed flex-1">{cert.description}</p>
                        <span className="text-secondary/50 text-[12px] mt-4 pt-3 border-t border-white/5">{cert.date}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SectionWrapper(Education, "education");
