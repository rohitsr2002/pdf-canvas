import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Heart, Hotel, Home, Factory, Plane } from "lucide-react";
import sectionHealthcare from "@/assets/section-healthcare.jpg";

const Sectors = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const sectors = [
    {
      icon: Heart,
      title: "Healthcare",
      description: "Hospitals, clinics, medical colleges with specialized HVAC and specialized utilities",
      count: "150+",
    },
    {
      icon: Hotel,
      title: "Hospitality",
      description: "Hotels, resorts, restaurants with premium comfort systems",
      count: "100+",
    },
    {
      icon: Home,
      title: "Residential",
      description: "Group housing, apartments, villas with efficient utilities",
      count: "120+",
    },
    {
      icon: Building2,
      title: "Commercial",
      description: "Office buildings, malls, trade centers with modern systems",
      count: "80+",
    },
    {
      icon: Factory,
      title: "Industrial",
      description: "Factories, warehouses, data centers with specialized needs",
      count: "50+",
    },
    {
      icon: Plane,
      title: "Infrastructure",
      description: "Airports, metro stations, government buildings",
      count: "30+",
    },
  ];

  return (
    <section className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary font-semibold mb-4 uppercase tracking-wider text-sm">
            Our Expertise
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Sectors We Serve
          </h2>
          <p className="text-muted-foreground text-lg">
            From healthcare facilities to commercial complexes, we deliver specialized
            MEP solutions tailored to each sector's unique requirements.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Sectors Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {sectors.map((sector, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 shadow-soft hover:shadow-elevated transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <sector.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <span className="text-2xl font-bold text-primary">{sector.count}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{sector.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{sector.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative sticky top-24"
          >
            <div className="rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={sectionHealthcare}
                alt="Healthcare Facility"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="inline-block px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium mb-4">
                  Healthcare Specialty
                </span>
                <h3 className="text-2xl font-bold text-background mb-2">
                  Complete Medical Facility Solutions
                </h3>
                <p className="text-background/80">
                  Specialized in hospital HVAC, specialized utilities, and critical care environments.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Sectors;