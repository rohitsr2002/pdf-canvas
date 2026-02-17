import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Building2, Hotel, Home, Utensils, House, School, Building } from "lucide-react";
import projectHealthcare from "@/assets/rajiv.jpg";
import projectHealthcare1 from "@/assets/regency.jpg";
import projectHotelk from "@/assets/King.jpg";
import projectHotel1 from "@/assets/hotel1.jpg";
import projectuniversity from "@/assets/university.jpg";
import projectuniversity1 from "@/assets/university1.jpg";
import Asima from "@/assets/asima.jpg";
import Triton from "@/assets/Triton.jpg";
import Westin from "@/assets/westin.jpg";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Projects", icon: Building2 },
    { id: "healthcare", label: "Healthcare", icon: Building2 },
    { id: "hotel", label: "Hotel", icon: Home },
    { id: "university", label: "University", icon: School },
    { id: "Residential", label: "Residential", icon: House },
    { id: "Commercial", label: "Commercial", icon: Building },
  ];

  const projects = [
    {
      id: 1,
      category: "healthcare",
      title: "RAJIV GANDHI CANCER INSTITUTE",
      location: "New Delhi",
      image: projectHealthcare,
      // description: "Complete MEP design for advanced cancer treatment facility",
    },
    {
      id: 2,
      category: "healthcare",
      title: " KING SAUD UNIVERSITY ENDOWMENT HOSPITAL",
      location: "Riyadh, KSA ",
      image: projectHotelk,
      
    },
    {
      id: 3,
      category: "unversity",
      title: "ASHOKA UNIVERSITY",
      location: "New Delhi",
      image: projectuniversity,
      // description: "Premium hotel HVAC and MEP systems",
    },
    {
      id: 4,
      category: "healthcare",
      title: "REGENCY HOSPITAL ",
      location: "Kanpur, UP",
      image: projectHealthcare1,
      // description: "International hospital MEP consultancy",
    },
    {
      id: 5,
      category: "hotel",
      title: "HILTON GARDEN INN HOTEL",
      location: "Vibhuti khand, Lucknow",
      image: projectHotel1,
      
    },
    {
      id: 6,
      category: "university",
      title: "AYURVEDIC COLLEGE",
      location: "Sadulpur, Rajasthan",
      image: projectuniversity1,
      // description: "Full MEP services for luxury hotel",
    },
     {
      id: 7,
      category: "Commercial",
      title: "TRINTON MALL",
      location: "Jaipur, Rajasthan",
      image: projectuniversity1,
      // description: "Full MEP services for luxury hotel",
    },
      {
      id: 8,
      category: "Commercial",
      title: "ASHIMA MALL",
      location: "Bhopal, MP",
      image: Asima,
      // description: "Full MEP services for luxury hotel",
    },
     {
      id: 9,
      category: "hotel",
      title: "WESTIN AND SHRISTI SERVICED APARTMENTS" 
,
      location: " Kolkata",
      image: Westin,
      // description: "Full MEP services for luxury hotel",
    },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block text-primary font-semibold mb-4 uppercase tracking-wider text-sm">
            Our Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our diverse portfolio of successful MEP projects across 
            healthcare, residential, and hospitality sectors.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "bg-card border border-border hover:border-primary/50 text-foreground/70 hover:text-primary"
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium mb-3 capitalize">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-primary-foreground mb-1">
                  {project.title}
                </h3>
                <p className="text-primary-foreground/80 text-sm mb-2">
                  {project.location}
                </p>
                {/* <p className="text-primary-foreground/60 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.description}
                </p> */}
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <button className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all duration-300">
            View All Projects
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;  