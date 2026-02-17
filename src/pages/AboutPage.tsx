import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, Globe, Target, Lightbulb } from "lucide-react";
import sectionConstruction from "@/assets/section-construction.jpg";
import sectionTeamWork from "@/assets/section-team-work.jpg";

const AboutPage = () => {
  const highlights = [
    { icon: Award, title: "Founded in 2005", description: "Multi-specialist engineers with 50+ years of experience" },
    { icon: Users, title: "30+ Engineers", description: "Highly trained professionals in all MEP disciplines" },
    { icon: Globe, title: "Global Reach", description: "Projects across India, GCC, Nepal, Bhutan, Bangladesh, Mauritius, Seychelles & East Africa" },
  ];

  const capabilities = [
    "2D and 3D CAD Solutions",
    "Building Information Modeling (BIM)",
    "AUTOCAD & REVIT Software",
    "Complete MEP Design & Audit",
    "Sustainable Engineering Solutions",
    "Value Engineering Services",
  ];

  const values = [
    { icon: Target, title: "Quality Focus", description: "Commitment to international standards and best practices in every project." },
    { icon: Lightbulb, title: "Innovation", description: "Leveraging latest CAD, BIM, and sustainable engineering technologies." },
    { icon: Award, title: "Excellence", description: "Delivering exceptional MEP solutions that exceed client expectations." },
    { icon: Users, title: "Teamwork", description: "Collaborative approach with architects, contractors, and stakeholders." },
  ];

  return (
    <PageLayout>
      <PageHeader
        title="About ABL Hospitech"
        subtitle="Pioneering MEP excellence since 2005 with 50+ years of combined expertise in mechanical, electrical, and plumbing consultancy."
        breadcrumb="About Us"
      />

      {/* Company Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block text-primary font-semibold mb-4 uppercase tracking-wider text-sm">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                Delivering MEP Excellence <span className="text-primary">Worldwide</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                ABL Hospitech Pvt Ltd was established by a group of multi-specialist and highly
                experienced engineers in Air-conditioning (HVAC), Electrical, Plumbing/Sanitation,
                and Fire Fighting services. Our founders bring over 50 years of individual expertise
                to every project.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We provide complete MEP design solutions for all buildings and projects, utilizing
                the latest CAD software to deliver 2D, 3D, and BIM solutions that meet international
                standards. Our area of operation spans India, GCC countries, Nepal, Bhutan, Bangladesh, Mauritius, Seychelles, and East Africa.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {capabilities.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground/80 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-elevated">
                <img src={sectionConstruction} alt="MEP Engineering" className="w-full h-[500px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-card p-6 rounded-2xl shadow-elevated border border-border">
                <div className="text-4xl font-bold text-primary mb-1">500+</div>
                <div className="text-muted-foreground text-sm">Projects Delivered</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 rounded-2xl bg-card shadow-soft hover:shadow-elevated transition-all border border-border/50"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all mb-5">
                  <item.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-elevated">
                <img src={sectionTeamWork} alt="Team Collaboration" className="w-full h-[450px] object-cover" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block text-primary font-semibold mb-4 uppercase tracking-wider text-sm">
                Our Values
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                What Drives <span className="text-primary">Our Work</span>
              </h2>

              <div className="space-y-6">
                {values.map((value, index) => (
                  <div key={index} className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                      <value.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{value.title}</h3>
                      <p className="text-muted-foreground text-sm">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Area of Operation */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">Our Area of Operation</h2>
            <p className="text-primary-foreground/80 text-lg max-w-3xl mx-auto mb-10">
              We undertake MEP consultancy services across India, GCC countries, Nepal, Bhutan,
              Bangladesh, Mauritius, Seychelles, and East Africa. Our international projects include Hospitals, Commercial Buildings,
              Airports, Metro Projects, and more.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {["India", "Saudi Arabia", "UAE", "Nepal", "Bangladesh", "Mauritius", "Seychelles", "East Africa"].map((country, i) => (
                <div key={i} className="px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground font-medium text-sm">
                  {country}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AboutPage;
