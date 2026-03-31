import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Holborn Travel Clinics",
    url: "https://www.holborntravelclinic.co.uk/",
    stack: "Next.js, WordPress for Appointment Booking & Blogs, SEO Optimized",
  },
  {
    title: "Aladdin Holidays",
    url: "https://www.aladdinholidays.com/",
    stack: "WordPress, ACF & Custom Templates, SEO Optimized",
  },
  {
    title: "Nidia Regalado",
    url: "https://www.nidiaregalado.com/",
    stack: "WordPress, Custom CPT, Templates & Taxonomies, SEO Optimized",
  },
  {
    title: "PowerUp Links",
    url: "https://poweruplinks.com/",
    stack: "WordPress, Custom CPT, Templates & Taxonomies, SEO Optimized",
  },
  {
    title: "Rapid Home Fix",
    url: "https://rapidhomefix.com/",
    stack: "WordPress, Custom CPT, Templates & Taxonomies, SEO Optimized",
  },
  {
    title: "HRV Real Estate",
    url: "https://www.hrvrealestate.ae/",
    stack: "WordPress, Custom CPT, Templates & Taxonomies, SEO Optimized",
  },
];

const RecentWorksSection = () => {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-xs font-display tracking-[0.3em] uppercase text-muted-foreground">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 text-foreground">
            Recent Works
          </h2>
          <div className="w-16 h-[2px] bg-primary mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300 hover:bg-muted/30"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
              </div>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                {project.stack}
              </p>
              <div className="mt-4 text-xs text-muted-foreground/60 font-body truncate">
                {project.url}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentWorksSection;
