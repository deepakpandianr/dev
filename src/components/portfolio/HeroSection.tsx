import { motion } from "framer-motion";
import { ArrowDown, Mail, Phone, MapPin } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden section-padding">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(0,0%,100%) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-5xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary font-display font-medium tracking-widest uppercase text-sm mb-4">
            Web Developer & SEO Specialist
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-6">
            <span className="text-foreground">Deepak</span>
            <br />
            <span className="text-gradient">Pandian R</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            Dynamic Web Developer with 5+ years of experience crafting responsive websites,
            implementing SEO strategies, and delivering high-quality user experiences.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a href="mailto:trdeepakpandian@gmail.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm">
              <Mail size={16} /> trdeepakpandian@gmail.com
            </a>
            <a href="tel:+916380429218" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm">
              <Phone size={16} /> +91 6380429218
            </a>
            <span className="flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin size={16} /> Bodinayakanur, Tamil Nadu
            </span>
          </div>

          <motion.a
            href="#experience"
            className="inline-flex items-center gap-2 text-primary font-display font-medium hover:gap-4 transition-all"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            Scroll to explore <ArrowDown size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
