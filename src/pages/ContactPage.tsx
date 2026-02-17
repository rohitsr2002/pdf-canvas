import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, Mail, MapPin, Send, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import locationqr from "@/assets/locationqr.png";

const ContactPage = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = [
    { icon: MapPin, title: "Visit Us", details: ["G-155, Basement, Kalkaji", "New Delhi 110 019"] },
    { icon: Phone, title: "Call Us", details: ["+91-11-41625566", "+91-11-46524180"] },
    { icon: Mail, title: "Email Us", details: ["abl@ablhospitech.com", "ashok@ablhospitech.com"] },
    { icon: Clock, title: "Working Hours", details: ["Mon - Sat: 9:00 AM - 6:00 PM", "Sunday: Closed"] },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <PageLayout>
      <PageHeader
        title="Contact Us"
        subtitle="Have a project in mind? Reach out to discuss how we can bring your vision to life with our comprehensive MEP solutions."
        breadcrumb="Contact"
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2 space-y-6"
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Get In Touch</h2>
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/50 shadow-soft transition-all"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    {item.details.map((detail, i) => (
                      <p key={i} className="text-muted-foreground text-sm">{detail}</p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-3"
            >
              <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-card shadow-elevated border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-6">Request a Quote</h3>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">Your Name</label>
                    <Input type="text" placeholder="John Doe" required className="bg-secondary/50 border-border focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">Email Address</label>
                    <Input type="email" placeholder="john@company.com" required className="bg-secondary/50 border-border focus:border-primary" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">Phone Number</label>
                    <Input type="tel" placeholder="+91 98765 43210" className="bg-secondary/50 border-border focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">Project Type</label>
                    <select className="w-full h-10 px-3 rounded-md bg-secondary/50 border border-border text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                      <option>Select Project Type</option>
                      <option>Healthcare</option>
                      <option>Hospitality</option>
                      <option>Residential</option>
                      <option>Commercial</option>
                      <option>Infrastructure</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground/80 mb-2">Project Details</label>
                  <Textarea placeholder="Tell us about your project requirements..." rows={4} className="bg-secondary/50 border-border focus:border-primary resize-none" />
                </div>
                <Button type="submit" variant="accent" size="lg" className="w-full" disabled={isSubmitted}>
                  {isSubmitted ? (
                    <><CheckCircle className="w-5 h-5 mr-2" /> Message Sent!</>
                  ) : (
                    <><Send className="w-5 h-5 mr-2" /> Send Message</>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Find Our Office</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Visit our headquarters in Kalkaji, New Delhi. Use the map below or scan the QR code for directions.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8 items-center">
            {/* Map (3/4 width) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3 rounded-2xl overflow-hidden shadow-elevated h-[450px] bg-muted border border-border"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.9181840925366!2d77.2605094!3d28.542178799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3da0af9f7d3%3A0x60ff77ccf43bd7e0!2sABL%20HOSPITECH%20PVT.%20LD.!5e0!3m2!1sen!2sin!4v1771315607293!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ABL Hospitech Location"
                className="grayscale hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>

            {/* QR Code (1/4 width) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1 flex flex-col items-center justify-center text-center p-8 rounded-2xl bg-card border border-border shadow-soft hover:shadow-elevated transition-all duration-300 group"
            >
              <div className="relative p-4 bg-white rounded-xl shadow-sm border border-border mb-6 group-hover:scale-105 transition-transform duration-500">
                <img
                  src={locationqr}
                  alt="Location QR Code"
                  className="w-full max-w-[150px] aspect-square object-contain"
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-foreground">Scan Me</h3>
                <p className="text-muted-foreground text-sm">
                  Scan to open our location directly in Google Maps
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="mt-6 w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                onClick={() => window.open("https://maps.app.goo.gl/yoEFu27iRR71enM9A", "_blank")}
              >
                Get Directions
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ContactPage;
