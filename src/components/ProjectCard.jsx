import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="card flex flex-col h-full"
    >
      <h3 className="font-display text-xl font-semibold text-slate-100">{project.title}</h3>
      <p className="text-slate-400 text-sm mt-3 flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-2 mt-4">
        {project.tech.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>

      {project.features?.length > 0 && (
        <ul className="mt-4 space-y-1 text-sm text-slate-400 list-disc list-inside">
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}

      <div className="flex gap-4 mt-6 pt-4 border-t border-navy-700">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-teal-400 transition-colors"
        >
          <FiGithub /> Code
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-amber-400 transition-colors"
          >
            <FiExternalLink /> Live Demo
          </a>
        )}
      </div>
    </motion.div>
  );
}
