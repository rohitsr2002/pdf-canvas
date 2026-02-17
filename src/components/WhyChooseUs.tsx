import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Clock, Award, Users, Target, Lightbulb } from "lucide-react";
import sectionConstruction from "@/assets/section-construction.jpg";

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const reasons = [
    {
      icon: Award,
      title: "50+ Years Experience",
      description: "Decades of expertise in MEP consultancy across diverse sectors",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "30+ qualified engineers with specialized skills",
    },
    {
      icon: Target,
      title: "Quality Focus",
      description: "Commitment to international standards and best practices",
    },
    {
      icon: Shield,
      title: "Reliable Partner",
      description: "Trusted by leading healthcare and hospitality brands",
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "On-time project completion with efficient workflows",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Latest CAD, BIM, and sustainable engineering solutions",
    },
  ];

  return (
    <section className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={sectionConstruction}
                alt="MEP Engineering Construction"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-8 -right-8 bg-card p-6 rounded-2xl shadow-elevated border border-border"
            >
              <div className="text-4xl font-bold text-primary mb-1">500+</div>
              <div className="text-muted-foreground text-sm">Projects Delivered</div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-primary font-semibold mb-4 uppercase tracking-wider text-sm">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Your Trusted MEP <span className="text-primary">Partner</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              We bring together experience, expertise, and innovation to deliver 
              comprehensive MEP solutions that exceed expectations.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                    <reason.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{reason.title}</h3>
                    <p className="text-muted-foreground text-sm">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;