import React, { useState, useEffect } from "react";
import { navLinks } from "../constants";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on anchor click
  const handleNavClick = (link) => {
    setActive(link.title);
    setToggle(false);
  };

  return (
    <nav
      className={`w-full flex items-center py-4 fixed top-0 z-50 transition-all duration-500 ${scrolled
        ? "glass-strong shadow-lg shadow-black/20"
        : "bg-transparent"
        }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto px-6 sm:px-16">

        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => {
            setActive("");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >

          <img
            src="/assets/logo.png"
            alt="Vikki Kumar logo"
            className="w-10 h-10 rounded-xl object-contain group-hover:scale-110 transition-all duration-300"
          />
          <p className="text-white text-[18px] font-bold tracking-tight">
            Vikki{" "}
            <span className="text-accent sm:inline hidden">Kumar</span>
          </p>
        </div>


        <ul className="list-none hidden md:flex flex-row gap-8">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className="relative group"
              onClick={() => setActive(link.title)}
            >
              <a
                href={`#${link.id}`}
                className={`${active === link.title ? "text-white" : "text-secondary"
                  } hover:text-white text-[15px] font-medium cursor-pointer transition-colors duration-300`}
              >
                {link.title}
              </a>

              <span
                className={`absolute -bottom-1 left-0 h-[2px] bg-accent rounded-full transition-all duration-300 ${active === link.title ? "w-full" : "w-0 group-hover:w-full"
                  }`}
              />
            </li>
          ))}
        </ul>


        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium hover:bg-accent/20 hover:border-accent/50 transition-all duration-300 hover:shadow-glow"
        >
          Let's Talk
        </a>


        <div className="md:hidden flex items-center">
          <button
            className="w-10 h-10 flex flex-col justify-center items-center gap-[5px] rounded-lg glass border-accent/20"
            onClick={() => setToggle(!toggle)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-[2px] bg-white transition-all duration-300 origin-center ${toggle ? "rotate-45 translate-y-[7px]" : ""
                }`}
            />
            <span
              className={`block w-5 h-[2px] bg-white transition-all duration-300 ${toggle ? "opacity-0 scale-0" : ""
                }`}
            />
            <span
              className={`block w-5 h-[2px] bg-white transition-all duration-300 origin-center ${toggle ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
            />
          </button>
        </div>


        <div
          className={`${toggle ? "flex" : "hidden"
            } md:hidden absolute top-16 right-4 left-4 glass rounded-2xl p-6 shadow-2xl z-50 flex-col border border-accent/10`}
        >
          <ul className="list-none flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`${active === link.title ? "text-white" : "text-secondary"
                    } font-poppins font-medium text-[16px] hover:text-white transition-colors duration-300 block py-1`}
                  onClick={() => handleNavClick(link)}
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-4 flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent-dark transition-all duration-300"
            onClick={() => setToggle(false)}
          >
            Let's Talk
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;