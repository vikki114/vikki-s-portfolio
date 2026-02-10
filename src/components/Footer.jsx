import React from "react";
import { contactDetails, navLinks } from "../constants";

const Footer = () => {
    return (
        <footer className="relative w-full bg-black-200 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-16 py-8 sm:py-10">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <div className="flex items-center gap-2">
                            <img src="/assets/logo.png" alt="Logo" className="w-8 h-8 rounded-lg object-contain" />
                            <span className="text-white font-bold text-[16px]">Vikki Kumar</span>
                        </div>
                        <p className="text-secondary/60 text-[13px]">Full Stack Web Developer</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6">
                        {navLinks.map((link) => (
                            <a key={link.id} href={`#${link.id}`} className="text-secondary/60 text-[13px] hover:text-accent transition-colors duration-300">{link.title}</a>
                        ))}
                    </div>

                    <div className="flex gap-3">
                        <a href={contactDetails.github} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-secondary/60 hover:text-accent hover:border-accent/30 hover:bg-accent/10 transition-all duration-300" title="GitHub">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                        </a>
                        <a href={contactDetails.linkedin} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-secondary/60 hover:text-accent hover:border-accent/30 hover:bg-accent/10 transition-all duration-300" title="LinkedIn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                        </a>
                        <a href={`mailto:${contactDetails.email}`} className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-secondary/60 hover:text-accent hover:border-accent/30 hover:bg-accent/10 transition-all duration-300" title="Email">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                        </a>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-center items-center gap-2 text-secondary/40 text-[12px]">
                    <span>© {new Date().getFullYear()} Vikki Kumar. All rights reserved.</span>
                    <span className="hidden sm:inline">·</span>
                    <span>Made with 💜 using React</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
