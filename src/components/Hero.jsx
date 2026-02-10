import React, { useState, useEffect } from "react";

const roles = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "3D Artist",
  "UI/UX Designer",
];

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  useEffect(() => {
    const role = roles[currentRole];
    let timeout;

    if (!isDeleting && displayText === role) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setCurrentRole((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? role.substring(0, displayText.length - 1)
              : role.substring(0, displayText.length + 1)
          );
        },
        isDeleting ? 40 : 80
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Animated Background  */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(145,94,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(145,94,255,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}

      <div className="absolute inset-0 top-[80px] sm:top-[120px] max-w-7xl mx-auto px-4 sm:px-6 sm:px-16 flex flex-col-reverse lg:flex-row items-center justify-center gap-8 lg:gap-16 z-10">

        {/* Text Side */}
        <div className="flex-1 flex flex-row items-start gap-4 sm:gap-5">
          {/* Decorative line */}
          <div className="flex flex-col justify-center items-center mt-5">
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-accent shadow-glow animate-pulse-glow" />
            <div className="w-1 sm:h-80 h-40 violet-gradient" />
          </div>

          {/* Text Content */}
          <div className="max-w-2xl lg:max-w-3xl">
            <p
              className={`text-secondary text-[15px] sm:text-[18px] font-medium tracking-wider uppercase transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
            >
              Hey there,
            </p>

            <h1
              className={`text-white font-black text-[28px] sm:text-[50px] lg:text-[72px] leading-tight mt-2 transition-all duration-700 delay-200 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              Hi, I'm <br />
              <span className="gradient-text">Vikki Kumar</span>
            </h1>

            <div
              className={`mt-4 flex items-center gap-2 transition-all duration-700 delay-[400ms] ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
            >
              <span className="text-secondary text-[16px] sm:text-[24px] lg:text-[28px] font-medium">
                I'm a{" "}
              </span>
              <span className="text-accent text-[16px] sm:text-[24px] lg:text-[28px] font-semibold typing-cursor">
                {displayText}
              </span>
            </div>

            <p
              className={`text-secondary/80 font-normal text-[14px] sm:text-[17px] mt-4 sm:mt-6 max-w-xl leading-relaxed transition-all duration-700 delay-[600ms] ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
            >
              A passionate Full Stack Developer transforming concepts into scalable, high-performance web applications. Specializing in the proprietary MERN stack and immersive 3D web experiences, I build solutions that blend technical excellence with intuitive design.
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-6 sm:mt-10 transition-all duration-700 delay-[800ms] ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
            >
              <a
                href="#projects"
                className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-accent text-white font-semibold text-[14px] sm:text-[15px] hover:bg-accent-dark transition-all duration-300 hover:shadow-glow-lg hover:scale-105 active:scale-95 text-center"
              >
                See What I've Built
              </a>
              <a
                href="#contact"
                className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-full border border-accent/40 text-accent font-semibold text-[14px] sm:text-[15px] hover:bg-accent/10 hover:border-accent transition-all duration-300 hover:scale-105 active:scale-95 text-center"
              >
                Say Hello
              </a>
            </div>
          </div>
        </div>

        {/* Image Side */}
        <div
          className={`flex-1 flex justify-center lg:justify-end items-center transition-all duration-1000 delay-500 ${loaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
        >
          <div className="relative w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[500px] lg:h-[500px] rounded-full border-4 border-accent/20 bg-accent/5 p-2 shadow-glow animate-float z-10 group">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/20 to-purple-500/20 blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
            <img
              src="/assets/profile.png"
              alt="Vikki Kumar"
              className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500 relative z-10"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden sm:flex">
        <div className="w-[30px] h-[50px] rounded-full border-2 border-secondary/40 flex items-start justify-center p-2">
          <div className="w-2 h-2 rounded-full bg-accent animate-bounce-slow" />
        </div>
        <span className="text-secondary/50 text-xs tracking-widest uppercase">
          Scroll Down
        </span>
      </div>
    </section>
  );
};

export default Hero;