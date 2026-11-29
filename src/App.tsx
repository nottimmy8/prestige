import React from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import FeaturedWorks from "./components/FeaturedWorks";
import Packages from "./components/Packages";
import Reviews from "./components/Reviews";

const App: React.FC = () => (
  <main>
    <Hero />
    <About />
    <Services />
    <FeaturedWorks />
    <Packages />
    <Reviews />
  </main>
);

export default App;
