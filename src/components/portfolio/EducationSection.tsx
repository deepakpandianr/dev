import { motion } from "framer-motion";
import { GraduationCap, Award, ExternalLink } from "lucide-react";

const EducationSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">Education & Certifications</h2>
          <div className="w-16 h-1 bg-primary rounded mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Education */}
          <motion.div
            className="glass-card p-6 md:p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <GraduationCap size={18} className="text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground">B.Sc Physics</h3>
                <p className="text-muted-foreground text-sm">Saraswathi Narayanan College, Madurai</p>
              </div>
            </div>
            <p className="text-secondary-foreground text-sm">2016 — 2019 · CGPA: 6.31</p>
          </motion.div>

          {/* Certifications */}
          <motion.div
            className="glass-card p-6 md:p-8 space-y-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Award size={18} className="text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground">Certifications</h3>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-foreground">JavaScript Certification — HCL GUVI</p>
                <p className="text-muted-foreground text-xs">July 2023 · ID: 28wq6225nb3858014V</p>
                <a
                  href="https://www.guvi.in/verify-certificate?id=28wq6225nb3858014V&course=javascriptTa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary text-xs flex items-center gap-1 mt-1 hover:underline"
                >
                  Verify <ExternalLink size={12} />
                </a>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">AI SEO Certification — Zammy Zaif</p>
                <p className="text-muted-foreground text-xs">February 2022 · ID: ZZ/MSEO/NOV 2021/0050M</p>
                <a
                  href="https://it2.tv/seo-update/gseo-certificate-verification/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary text-xs flex items-center gap-1 mt-1 hover:underline"
                >
                  Verify <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
