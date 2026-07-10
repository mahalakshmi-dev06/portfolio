import { motion } from "framer-motion";
import { experience } from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  return (
    <section id="experience" className="section-container">
      <SectionTitle eyebrow="Journey" title="Experience" />

      <div className="relative max-w-3xl mx-auto">
        {/* center vertical line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-navy-700 -translate-x-1/2 hidden sm:block" />
        {/* mobile left line */}
        <div className="absolute left-3 top-0 bottom-0 w-px bg-navy-700 sm:hidden" />

        <div className="space-y-12 sm:space-y-16">
          {experience.map((exp, i) => {
            const fromLeft = i % 2 === 0;
            return (
              <div key={exp.role} className="relative">
                {/* node */}
                <div className="absolute left-3 sm:left-1/2 top-1.5 h-3.5 w-3.5 rounded-full bg-amber-500 border-4 border-navy-950 sm:-translate-x-1/2 z-10" />

                <motion.div
                  initial={{ opacity: 0, x: fromLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5 }}
                  className={`pl-10 sm:pl-0 sm:w-[calc(50%-2rem)] ${
                    fromLeft ? "sm:mr-auto sm:text-right sm:pr-2" : "sm:ml-auto sm:pl-2"
                  }`}
                >
                  <div className="card">
                    <h3 className="font-display font-semibold text-slate-100">{exp.role}</h3>
                    <p className="text-teal-400 text-sm mt-0.5">{exp.org}</p>
                    {exp.period && (
                      <p className="text-slate-500 text-xs mt-0.5">{exp.period}</p>
                    )}
                    <p className="text-slate-400 text-sm mt-2">{exp.description}</p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
