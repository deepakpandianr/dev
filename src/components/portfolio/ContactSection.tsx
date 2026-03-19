import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">Get In Touch</h2>
          <div className="w-16 h-1 bg-primary rounded mx-auto mb-8" />
          <p className="text-muted-foreground max-w-md mx-auto mb-12">
            Looking for a skilled web developer? Let's connect and build something great together.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:trdeepakpandian@gmail.com"
              className="glass-card px-6 py-4 flex items-center justify-center gap-3 hover:border-primary/50 transition-colors group"
            >
              <Mail size={18} className="text-primary" />
              <span className="text-secondary-foreground group-hover:text-foreground transition-colors text-sm">trdeepakpandian@gmail.com</span>
            </a>
            <a
              href="tel:+916380429218"
              className="glass-card px-6 py-4 flex items-center justify-center gap-3 hover:border-primary/50 transition-colors group"
            >
              <Phone size={18} className="text-primary" />
              <span className="text-secondary-foreground group-hover:text-foreground transition-colors text-sm">+91 6380429218</span>
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-muted-foreground text-sm">
            <MapPin size={14} />
            <span>Bodinayakanur, Tamil Nadu 625513</span>
          </div>

          <div className="mt-4 flex justify-center gap-2 text-muted-foreground text-xs">
            <Globe size={14} />
            <span>Tamil · English · Kannada · Hindi</span>
          </div>
        </motion.div>

        <div className="mt-20 pt-8 border-t border-border">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Deepak Pandian R. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
