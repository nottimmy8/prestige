import React from "react";
import Hero from "./components/Hero";
import OurVision from "./components/OurVision";
import About from "./components/About";
import Services from "./components/Services";
import FeaturedWorks from "./components/FeaturedWorks";
import Packages from "./components/Packages";
import MeetTheTeam from "./components/MeetTheTeam";
import Reviews from "./components/Reviews";
import CaptureVision from "./components/CaptureVision";
import FilmStrip from "./components/FilmStrip";
import Footer from "./components/Footer";

const App: React.FC = () => (
  <main>
    <Hero />
    <OurVision />
    <About />
    <Services />
    <FeaturedWorks />
    <Packages />
    <MeetTheTeam />
    <Reviews />
    <CaptureVision />
    <FilmStrip />
    <Footer />
  </main>
);

export default App;
