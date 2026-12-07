import React from "react";
import Hero from "./components/Hero";
import OurVision from "./components/OurVision";
import About from "./components/About";
import Showreel from "./components/Showreel";
import Services from "./components/Services";
import FeaturedWorks from "./components/FeaturedWorks";
import Packages from "./components/Packages";
import MeetTheTeam from "./components/MeetTheTeam";
import Clients from "./components/Clients";
import Reviews from "./components/Reviews";
import CaptureVision from "./components/CaptureVision";
import Footer from "./components/Footer";
import StatsGrid from "./components/StatsGrid";

const App: React.FC = () => (
  <main>
    <Hero />
    <StatsGrid />
    <OurVision />
    <About />
    <Showreel />
    <Services />
    <FeaturedWorks />
    <Clients />
    <Packages />
    <MeetTheTeam />
    <Reviews />

    <CaptureVision />
    <Footer />
  </main>
);

export default App;
