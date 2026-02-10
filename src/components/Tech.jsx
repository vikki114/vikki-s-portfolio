import React, { useEffect, useRef, useState } from "react";
import SectionWrapper from "../hoc/SectionWrapper";
import { technologies } from "../constants";


const TechItem = ({ tech, index, vis }) => (
    <div
        className={`transition-all duration-500 ${vis ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
        style={{ transitionDelay: `${index * 40}ms` }}
    >
        <span className="inline-block px-4 py-2 rounded-xl bg-tertiary border border-white/5 text-white/80 text-[14px] font-medium hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 cursor-default">
            {tech.name}
        </span>
    </div>
);

const Tech = () => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, []);

    let globalIndex = 0;
    return (
        <>
            <div ref={ref} className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <p className="section-subtext">My toolbox</p>
                <h2 className="section-heading mt-2">Skills & Technologies<span className="text-accent">.</span></h2>
            </div>
            <div className="mt-14 flex flex-col gap-10">
                {Object.entries(technologies).map(([category, techs]) => (
                    <div key={category}>
                        <h3 className="text-white/80 text-[15px] font-semibold mb-4 flex items-center gap-3">
                            <span className="w-8 h-[2px] bg-accent rounded-full" />{category}
                        </h3>
                        <div className="flex flex-col gap-3">
                            {techs.map((tech) => {
                                const idx = globalIndex++;
                                return <TechItem key={tech.name} tech={tech} index={idx} vis={vis} />;
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default SectionWrapper(Tech, "skills");
