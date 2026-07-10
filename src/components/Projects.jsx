import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { SiPython, SiOpencv, SiReact, SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiPandas } from "react-icons/si";
import { FaMicrochip } from "react-icons/fa";
import { projects } from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

const techIcons = {
  Python: SiPython,
  OpenCV: SiOpencv,
  MediaPipe: FaMicrochip,
  "Arduino Nano": FaMicrochip,
  "Pulse Sensor": FaMicrochip,
  React: SiReact,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  MongoDB: SiMongodb,
  SQL: SiMysql,
  Pandas: SiPandas,
  Matplotlib: FaMicrochip,
};

function TechBadge({ name }) {
  const Icon = techIcons[name] || FaMicrochip;
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/60 border border-slate-700 text-slate-300 text-xs">
      <Icon className="text-teal-400" />
      {name}
    </span>
  );
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = projects[activeIndex];

  return (
    <section id="projects" className="section-container">
      <SectionTitle
        eyebrow="Work"
        title="Projects"
        subtitle="Click a project to explore it."
      />

      {/* Circle selector row - wraps responsively for any number of projects */}
      <div className="flex flex-wrap justify-center gap-6 sm:gap-8 mb-10">
        {projects.map((project, i) => {
          const isActive = i === activeIndex;
          return (
            <motion.button
              key={project.title}
              onClick={() => setActiveIndex(i)}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              className={`relative h-32 w-32 sm:h-36 sm:w-36 rounded-full flex items-center justify-center text-center px-4 text-sm font-display font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-navy-900 text-white ring-2 ring-teal-400 shadow-[0_0_25px_rgba(45,212,191,0.35)]"
                  : "bg-slate-800/40 text-slate-400 ring-1 ring-slate-700 hover:ring-slate-500 hover:text-slate-200"
              }`}
            >
              {project.title}
            </motion.button>
          );
        })}
      </div>

      {/* Detail panel for the selected project */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="card max-w-3xl mx-auto p-6 sm:p-8"
        >
          <h3 className="font-display text-2xl font-bold text-white mb-4">{active.title}</h3>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
            {active.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-5">
            {active.tech.map((t) => (
              <TechBadge key={t} name={t} />
            ))}
          </div>

          {active.features && active.features.length > 0 && (
            <ul className="space-y-2 mb-6">
              {active.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-slate-300 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-400 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center gap-5 pt-4 border-t border-slate-700/60">
            {active.github && (
              <a
                href={active.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-teal-400 transition text-sm"
              >
                <FiGithub /> Code
              </a>
            )}
            {active.demo && (
              <a
                href={active.demo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-teal-400 transition text-sm"
              >
                <FiExternalLink /> Live Demo
              </a>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
