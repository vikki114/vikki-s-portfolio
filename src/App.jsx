import React from "react";
import { BrowserRouter } from "react-router-dom";
import {
  Navbar,
  Hero,
  About,
  Tech,
  Experience,
  Works,
  Education,
  Contact,
  Footer,
  ScrollToTop,
} from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <Navbar />
        <Hero />
        <About />
        <Tech />
        <Experience />
        <Works />
        <Education />
        <Contact />
        <Footer />
        <ScrollToTop />
      </div>
    </BrowserRouter>
  );
};

export default App;