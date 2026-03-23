import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Fullstack Web Developer",
    company: "Acrossys Digital",
    location: "Coimbatore",
    period: "Dec 2025 — Current",
    highlights: [
      "Developed Figma designs into fully functional, custom WordPress websites with responsive and user-centric layouts.",
      "Built and deployed custom WordPress plugins based on client requirements, leveraging AI tools like ChatGPT and Gemini to enhance development efficiency.",
      "Designed and developed responsive websites using HTML, CSS, JavaScript, and WordPress, ensuring cross-platform compatibility and seamless user experiences.",
      "Implemented effective SEO strategies using Google Analytics (GA4), Google Search Console (GSC), Google Tag Manager (GTM), and structured data to improve search visibility and increase organic traffic.",
      "Optimized front-end performance and reduced server response time through efficient coding practices, caching techniques, and backend/database enhancements.",
      "Strengthened website security by identifying vulnerabilities, applying timely patches, and maintaining updated software and plugins.",
      "Converted HTML designs into custom WordPress themes without using paid templates, ensuring lightweight and fully customized solutions.",
      "Collaborated with designers and business development executives (BDEs), and coordinated task assignments for design workflows",
    ],
  },
  {
    title: "Senior Web Developer",
    company: "Versa Forge LLP",
    location: "Tirunelveli",
    period: "Jan 2025 — Nov 2025",
    highlights: [
      "Designed responsive websites using HTML, CSS, JavaScript, WordPress, React.js, and Next.js",
      "Deployed React.js and Next.js apps on Vercel via GitHub and live on VPS servers",
      "Implemented SEO strategies using GA4, GSC, GTM, and structured data",
      "Mentored junior developers through code reviews and best-practice sharing",
      "Developed custom WordPress plugins with AI-assisted support",
      "Converted HTML designs into custom WordPress themes without paid templates",
    ],
  },
  {
    title: "Web Developer",
    company: "Bams Technologies Pvt Ltd",
    location: "Thiruvananthapuram",
    period: "Jun 2021 — Dec 2024",
    highlights: [
      "Built static and dynamic websites including e-commerce platforms using WordPress",
      "Improved website performance by optimizing front-end code and caching strategies",
      "Boosted SEO performance with metadata optimization and schema markup",
      "Developed custom WordPress plugins with AI-assisted support",
      "Strengthened security through vulnerability assessments and timely patching",
    ],
  },
  {
    title: "Web Designer",
    company: "Oofx Infotech",
    location: "Madurai",
    period: "Sep 2020 — May 2021",
    highlights: [
      "Designed responsive websites using HTML, CSS, JavaScript, Bootstrap and WordPress",
      "Created visual assets with Adobe Photoshop ensuring brand consistency",
      "Built interactive, user-friendly interfaces aligned with modern UX/UI practices",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">Experience</h2>
          <div className="w-16 h-1 bg-primary rounded mb-12" />
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="glass-card p-6 md:p-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Briefcase size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-semibold text-foreground">{exp.title}</h3>
                    <p className="text-primary text-sm">{exp.company} · {exp.location}</p>
                  </div>
                </div>
                <span className="text-muted-foreground text-sm mt-2 md:mt-0">{exp.period}</span>
              </div>
              <ul className="space-y-2">
                {exp.highlights.map((item, j) => (
                  <li key={j} className="text-secondary-foreground text-sm flex items-start gap-2">
                    <span className="text-primary mt-1.5 shrink-0">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
