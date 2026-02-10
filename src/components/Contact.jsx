import React, { useEffect, useRef, useState } from "react";
import SectionWrapper from "../hoc/SectionWrapper";
import { contactDetails } from "../constants";

const Contact = () => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, []);

    const contactItems = [
        { emoji: "✉️", label: "Email", value: contactDetails.email, href: `mailto:${contactDetails.email}` },
        { emoji: "📞", label: "Phone", value: contactDetails.phone, href: `tel:${contactDetails.phone}` },
        { emoji: "📍", label: "Location", value: contactDetails.address, href: null },
    ];

    return (
        <div ref={ref}>
            <div className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <p className="section-subtext">Let's connect</p>
                <h2 className="section-heading mt-2">Reach Me<span className="text-accent">.</span></h2>
            </div>

            <div className={`mt-12 max-w-xl flex flex-col gap-5 transition-all duration-700 delay-200 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                {contactItems.map((item, i) => {
                    const inner = (
                        <div className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-card rounded-xl glow-border card-hover group">
                            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300 text-xl">{item.emoji}</div>
                            <div>
                                <p className="text-secondary/60 text-[12px] uppercase tracking-wider">{item.label}</p>
                                <p className="text-white text-[15px] font-medium mt-0.5 group-hover:text-accent transition-colors duration-300">{item.value}</p>
                            </div>
                        </div>
                    );
                    return item.href ? <a key={i} href={item.href}>{inner}</a> : <div key={i}>{inner}</div>;
                })}

                {/* Social Links */}
                <div className="mt-4">
                    <p className="text-secondary/60 text-[12px] uppercase tracking-wider mb-4">I'm also on</p>
                    <div className="flex gap-3">
                        <a href={contactDetails.github} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-card border border-white/10 flex items-center justify-center text-secondary hover:text-accent hover:border-accent/30 hover:bg-accent/10 transition-all duration-300 hover:scale-110" title="GitHub">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                        </a>
                        <a href={contactDetails.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-card border border-white/10 flex items-center justify-center text-secondary hover:text-accent hover:border-accent/30 hover:bg-accent/10 transition-all duration-300 hover:scale-110" title="LinkedIn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                        </a>
                        <a href={`mailto:${contactDetails.email}`} className="w-12 h-12 rounded-xl bg-card border border-white/10 flex items-center justify-center text-secondary hover:text-accent hover:border-accent/30 hover:bg-accent/10 transition-all duration-300 hover:scale-110" title="Email">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SectionWrapper(Contact, "contact");
