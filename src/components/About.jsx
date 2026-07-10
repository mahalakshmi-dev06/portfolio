import { motion } from "framer-motion";
import { FiCode, FiBarChart2, FiCpu } from "react-icons/fi";
import { personal, about } from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

const whatIDo = [
  {
    icon: <FiBarChart2 />,
    title: "Data Analytics",
    desc: "Turning raw data into clear, actionable insights using SQL, Excel and Power BI.",
  },
  {
    icon: <FiCode />,
    title: "Frontend Development",
    desc: "Building responsive, modern interfaces with React and Tailwind CSS.",
  },
  {
    icon: <FiCpu />,
    title: "Software Development",
    desc: "Solving problems with Java, Python and clean, structured code.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-container">
      <SectionTitle eyebrow="About Me" title="Who I Am" />

      <div className="grid md:grid-cols-[0.85fr_1.6fr] gap-10">
        {/* Left: photo + quick facts card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="card flex flex-col items-center text-center gap-4 h-fit sticky top-24">
            <div>
              <p className="font-display font-semibold text-slate-100 text-lg">{personal.name}</p>
              <p className="text-amber-400 text-sm mt-1">{about.careerGoal}</p>
            </div>
            <div className="w-full border-t border-navy-700 pt-4 text-left space-y-2 text-sm">
              <p className="text-slate-400">
                <span className="text-slate-200 font-medium">Degree: </span>
                {about.education.degree}
              </p>
              <p className="text-slate-400">
                <span className="text-slate-200 font-medium">College: </span>
                {about.education.college}
              </p>
              <p className="text-slate-400">
                <span className="text-slate-200 font-medium">CGPA: </span>
                {about.education.cgpa}
              </p>
              <p className="text-slate-400">
                <span className="text-slate-200 font-medium">Duration: </span>
                {about.education.years}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: intro + what I do + fun facts */}
        <div className="space-y-10">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-slate-400 leading-relaxed text-base md:text-lg"
          >
            I'm <span className="text-slate-100 font-medium">{personal.name}</span>, a final-year{" "}
            {about.education.degree} student passionate about {about.interests.join(", ")}. I love
            working at the intersection of data and design — building interfaces that are as
            functional as they are clear.
          </motion.p>

          <div>
            <h3 className="font-display font-semibold text-slate-100 mb-4 text-lg">What I Do?</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {whatIDo.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="card group hover:border-teal-400/40 transition-colors"
                >
                  <div className="h-11 w-11 rounded-lg bg-teal-400/10 text-teal-400 flex items-center justify-center text-lg group-hover:bg-teal-400/20 transition-colors">
                    {item.icon}
                  </div>
                  <h4 className="mt-4 font-display font-semibold text-slate-100 text-sm">
                    {item.title}
                  </h4>
                  <p className="text-slate-500 text-xs mt-2 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
