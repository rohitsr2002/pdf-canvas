import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, Award, Users, Globe } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Award,
      title: "Founded in 2005",
      description: "Multi-specialist engineers with 50+ years of experience",
    },
    {
      icon: Users,
      title: "30+ Engineers",
      description: "Highly trained professionals in all MEP disciplines",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Projects across India, GCC, Nepal, Bhutan, Bangladesh, Mauritius, Seychelles & East Africa",
    },
  ];

  const capabilities = [
    "2D and 3D CAD Solutions",
    "Building Information Modeling (BIM)",
    "AUTOCAD & REVIT Software",
    "Complete MEP Design & Audit",
    "Sustainable Engineering Solutions",
    "Value Engineering Services",
  ];

  return (
    <section id="about" className="py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-primary font-semibold mb-4 uppercase tracking-wider text-sm">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Pioneering MEP Excellence{" "}
              <span className="text-primary">Since 2005</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              ABL Hospitech Pvt Ltd was established by a group of multi-specialist 
              and highly experienced engineers in Air-conditioning (HVAC), Electrical, 
              Plumbing/Sanitation, and Fire Fighting services. Our founders bring over 
              50+ years of individual expertise to every project.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We provide complete MEP design solutions for all buildings and projects, 
              utilizing the latest CAD software to deliver 2D, 3D, and BIM solutions 
              that meet international standards.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {capabilities.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground/80 text-sm">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group p-6 rounded-2xl bg-card shadow-soft hover:shadow-elevated transition-all duration-300 border border-border/50"
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                    <item.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Accent Box */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="p-8 rounded-2xl bg-primary text-primary-foreground"
            >
              <h3 className="text-2xl font-bold mb-3">
                Our Area of Operation
              </h3>
              <p className="text-primary-foreground/90">
                We undertake MEP consultancy services across India, GCC countries, 
                Nepal, Bhutan, Bangladesh, Mauritius, Seychelles, and East Africa. Our international projects include 
                Hospitals, Commercial Buildings, Airports, Metro Projects, and more.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;