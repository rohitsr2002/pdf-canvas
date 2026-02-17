import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Building2, Square } from "lucide-react";
import { projects, projectCategories } from "@/data/projects";

// Import category images for production bundling
import healthcareImg from "@/assets/project-healthcare.jpg";
import hospitalityImg from "@/assets/project-hospitality.jpg";
import housingImg from "@/assets/project-housing.jpg";
import universityImg from "@/assets/university.jpg";
import tritonImg from "@/assets/Triton.jpg";
import defaultImg from "@/assets/section-construction.jpg";

const categoryImages: Record<string, string> = {
  hospitals: healthcareImg,
  hotels: hospitalityImg,
  housing: housingImg,
  "farm-houses": housingImg,
  universities: universityImg,
  "retail-infra": tritonImg,
};

const ProjectsPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <PageLayout>
      <PageHeader
        title="Our Portfolio"
        subtitle="A comprehensive record of excellence in MEP consultancy across diverse sectors and geographies."
        breadcrumb="Projects"
      />

      <section className="py-20 bg-background min-h-screen">
        <div className="container mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === "all"
                ? "bg-primary text-primary-foreground shadow-glow"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
            >
              All Projects
            </button>
            {projectCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/50 shadow-soft hover:shadow-elevated transition-all duration-300"
                >
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image || categoryImages[project.category] || defaultImg}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-60" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                      {projectCategories.find(c => c.id === project.category)?.label}
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    <div className="mt-auto space-y-2">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="text-sm">{project.location}</span>
                      </div>

                      {project.area && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Square className="w-4 h-4 text-primary" />
                          <span className="text-sm font-medium">Built-up: {project.area}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <Building2 className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Total Projects", value: projects.length + "+" },
              { label: "Healthcare Units", value: projects.filter(p => p.category === "hospitals").length + "+" },
              { label: "Hotels", value: projects.filter(p => p.category === "hotels").length + "+" },
              { label: "Global Reach", value: "10+ Countries" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Engineering Your Vision into Reality
            </h2>
            <p className="text-primary-foreground/80 mb-10 max-w-2xl mx-auto text-lg">
              Join our list of prestigious clients and experience the difference of specialized MEP expertise.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-10 py-4 rounded-xl bg-background text-primary font-bold hover:bg-secondary transition-all shadow-elevated"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ProjectsPage;

