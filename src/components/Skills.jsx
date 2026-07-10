import { motion } from "framer-motion";
import { FiTarget, FiCode, FiBarChart2, FiDatabase } from "react-icons/fi";
import { skills, about } from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

const categoryIcons = {
  "Programming & Data Analytics": <FiBarChart2 />,
  "Frontend Development": <FiCode />,
  "Tools & Database": <FiDatabase />,
};

const barSkills = [
  { name: "Python", value: 85 },
  { name: "SQL", value: 80 },
  { name: "Microsoft Excel", value: 90 },
  { name: "Power BI", value: 78 },
  { name: "Java", value: 75 },
  { name: "Pandas / NumPy", value: 70 },
];

const ringSkills = [
  { name: "Python", value: 85, color: "#2dd4bf" },
  { name: "SQL", value: 80, color: "#f5b344" },
  { name: "React", value: 78, color: "#38bdf8" },
  { name: "Power BI", value: 75, color: "#a78bfa" },
  { name: "Java", value: 78, color: "#f472b6" },
];

function SkillBar({ name, value, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -15 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-slate-300">{name}</span>
        <span className="text-xs text-teal-400 font-medium">{value}%</span>
      </div>
      <div className="h-2 w-full bg-navy-900 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.1, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-teal-400 to-amber-400"
        />
      </div>
    </motion.div>
  );
}

function SkillRing({ name, value, color }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="h-[72px] w-[72px] rounded-full flex items-center justify-center"
        style={{ background: `conic-gradient(${color} ${value * 3.6}deg, #16213e 0deg)` }}
      >
        <div className="h-[56px] w-[56px] rounded-full bg-navy-900 flex items-center justify-center">
          <span className="font-display font-bold text-slate-100 text-sm">{value}%</span>
        </div>
      </div>
      <p className="text-slate-400 text-xs">{name}</p>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-container">
      <SectionTitle eyebrow="What I Work With" title="Skills" />

      {/* Computer Skills (bars) + Tech Skills (rings) */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="card"
        >
          <h3 className="font-display font-semibold text-slate-100 mb-6">Computer Skills</h3>
          <div className="space-y-5">
            {barSkills.map((s, i) => (
              <SkillBar key={s.name} name={s.name} value={s.value} delay={i * 0.08} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="card flex flex-col"
        >
          <h3 className="font-display font-semibold text-slate-100 mb-2">Tech Skills</h3>
          <p className="text-slate-500 text-xs italic mb-6">
            "Consistent practice turns tools into instincts."
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-3 gap-6 mt-auto">
            {ringSkills.slice(0, 3).map((r) => (
              <SkillRing key={r.name} {...r} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-6 mt-6 justify-items-center">
            {ringSkills.slice(3).map((r) => (
              <SkillRing key={r.name} {...r} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Category cards - 3 equal columns */}
      <div className="grid md:grid-cols-3 gap-6">
        {Object.entries(skills).map(([group, items], i) => (
          <motion.div
            key={group}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="card"
          >
            <div className="h-10 w-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center text-lg">
              {categoryIcons[group]}
            </div>
            <h3 className="font-display font-semibold text-slate-100 mt-4 mb-4">{group}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Career focus highlight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl p-6 mt-6 bg-gradient-to-br from-teal-500/20 to-amber-500/20 border border-teal-400/30 flex items-center justify-center gap-4 text-center"
      >
        <div className="h-11 w-11 rounded-xl bg-navy-900/60 text-teal-400 flex items-center justify-center text-xl shrink-0">
          <FiTarget />
        </div>
        <div className="text-left">
          <p className="text-slate-100 font-display font-semibold">{about.careerGoal}</p>
          <p className="text-slate-400 text-xs">Primary career focus</p>
        </div>
      </motion.div>
    </section>
  );
}
