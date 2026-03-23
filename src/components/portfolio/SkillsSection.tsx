import { motion } from "framer-motion";

const skillGroups = [
  { label: "Frontend", skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "React.js", "Next.js", "TypeScript"] },
  { label: "Backend / CMS", skills: ["WordPress", "PHP", "MySQL"] },
  { label: "Design", skills: ["Adobe Photoshop", "Canva"] },
  { label: "DevOps", skills: ["VPS Server", "GitHub", "Vercel", "CI/CD Basics", "Netlify", "Domains & DNS Management", "SSL Configuration", "Basic Linux Commands", "cPanel / Plesk",
"Nginx / Apache configuration", "FTP/SFTP management"] },
  { label: "Digital Marketing", skills: ["SEO", "Google Analytics", "Search Console", "Tag Manager"] },
];

const SkillsSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">Skills</h2>
          <div className="w-16 h-1 bg-primary rounded mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <motion.div
              key={i}
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <h3 className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-4">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-border/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
