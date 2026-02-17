import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import sectionTeamWork from "@/assets/section-team-work.jpg";

const Clients = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const clients = [
    "Fortis Healthcare",
    "ITC Hotels",
    "Oberoi Group",
    "Marriott Hotels",
    "Radisson Hotels",
    "Max Healthcare",
    "Adani Group",
    "British High Commission",
    "King Saud University",
    "DMRC",
    "Rajiv Gandhi Cancer Institute",
    "Universal Trade Towers",
    "Apollo Health Care",
    "Hilton",
    "IHG",
    "Starwood",
    "DLF",
    "Bharti Real Estate"
  ];

  return (
    <section className="py-24 bg-muted/30" ref={ref}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-primary font-semibold mb-4 uppercase tracking-wider text-sm">
              Our Clients
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Trusted by <span className="text-primary">Industry Leaders</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              We're proud to have partnered with some of the most prestigious names
              in healthcare, hospitality, and infrastructure sectors across India and globally.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {clients.map((client, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="px-4 py-3 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-soft transition-all text-center"
                >
                  <span className="text-sm font-medium text-foreground/80">{client}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={sectionTeamWork}
                alt="Team Collaboration"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground p-6 rounded-2xl shadow-elevated"
            >
              <div className="text-4xl font-bold mb-1">10+</div>
              <div className="text-primary-foreground/80 text-sm">Countries Served</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Clients;