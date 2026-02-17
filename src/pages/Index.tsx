import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import Sectors from "@/components/Sectors";
import Projects from "@/components/Projects";
import Clients from "@/components/Clients";

import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <Services />
      <Sectors />
      <Projects />
      <Clients />
     
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;