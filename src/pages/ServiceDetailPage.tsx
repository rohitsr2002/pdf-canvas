import { useParams, Navigate } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { services } from "@/data/services";

const ServiceDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <PageLayout>
      <PageHeader
        title={service.title}
        subtitle={service.description}
        breadcrumb={`Services / ${service.title}`}
      />

      {/* Service Details */}
      <section className="py-20 bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{service.title}</h2>
                    <p className="text-muted-foreground text-sm">Comprehensive MEP Consultancy</p>
                  </div>
                </div>

                <p className="text-muted-foreground text-lg leading-relaxed mb-10">
                  {service.longDescription}
                </p>

                {/* Key Points */}
                <h3 className="text-xl font-bold text-foreground mb-6">What We Offer</h3>
                <div className="grid md:grid-cols-2 gap-4 mb-10">
                  {service.keyPoints.map((point, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground/80 text-sm">{point}</span>
                    </motion.div>
                  ))}
                </div>

                {/* CTA */}
                <div className="p-8 rounded-2xl bg-primary">
                  <h3 className="text-xl font-bold text-primary-foreground mb-3">
                    Need {service.title}?
                  </h3>
                  <p className="text-primary-foreground/70 mb-6">
                    Contact us today to discuss your project requirements and get a customized quote.
                  </p>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 shadow-glow transition-all"
                  >
                    Get a Quote
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Sidebar - Other Services */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="sticky top-24">
                <h3 className="text-lg font-bold text-foreground mb-6">Other Services</h3>
                <div className="space-y-3">
                  {otherServices.map((s) => (
                    <a
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/50 shadow-soft hover:shadow-elevated transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                        <s.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                      </div>
                      <span className="text-foreground/80 font-medium text-sm group-hover:text-primary transition-colors">
                        {s.title}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ServiceDetailPage;
