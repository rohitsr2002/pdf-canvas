import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Linkedin, Mail, Award } from "lucide-react";

const Team = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const team = [
    {
      name: "Mr. Ashok Dhar",
      role: "Director - HVAC",
      qualification: "B.E (Hons), Jadavpur | M.Tech, Sheffield UK",
      experience: "40+ years in HVAC design and contracting",
      highlights: "Oberoi Hotels, ITC Gardenia, Universal Trade Towers",
    },
    {
      name: "Mr. Bhupinder Singh",
      role: "Director - Plumbing",
      qualification: "D.M.E",
      experience: "40+ years in PHE and HVAC systems",
      highlights: "British High Commission, Fortis Hospitals, Radisson Hotels",
    },
    {
      name: "Mr. Mohd. Anas Saifi",
      role: "Project Manager - HVAC",
      qualification: "B.E. (Mech.) - Jamia Millia Islamia",
      experience: "12+ years in HVAC design",
      highlights: "Hotel Ista, Radisson Hotels, Metro Projects",
    },
    {
      name: "Mr. Amjad Hussain",
      role: "Project Manager - Electrical",
      qualification: "D.M.E. (Electrical)",
      experience: "11+ years in Electrical design",
      highlights: "Celeste Tower, Splendor Tower, Multiple Hotels",
    },
  ];

  return (
    <section id="team" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary font-semibold mb-4 uppercase tracking-wider text-sm">
            Leadership
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Meet Our Expert Team
          </h2>
          <p className="text-muted-foreground text-lg">
            Our leadership brings decades of combined experience in MEP consultancy, 
            ensuring excellence in every project we undertake.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-primary/50 shadow-soft hover:shadow-elevated transition-all duration-300">
                {/* Avatar Placeholder */}
                <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary-foreground">
                      {member.name.split(' ').slice(-1)[0][0]}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium text-sm mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm mb-2">
                    {member.qualification}
                  </p>
                  <p className="text-foreground/70 text-sm mb-4">
                    {member.experience}
                  </p>

                  {/* Highlights */}
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-secondary/50">
                    <Award className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {member.highlights}
                    </p>
                  </div>
                </div>

                {/* Social Links */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-8 h-8 rounded-full bg-foreground/80 flex items-center justify-center hover:bg-primary transition-colors">
                    <Linkedin className="w-4 h-4 text-background" />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-foreground/80 flex items-center justify-center hover:bg-primary transition-colors">
                    <Mail className="w-4 h-4 text-background" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;