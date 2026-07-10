import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiArrowDown } from "react-icons/fi";
import { FiBarChart2, FiCode, FiCpu } from "react-icons/fi";
import { personal } from "../data/portfolioData";

const miniServices = [
  { icon: <FiBarChart2 />, label: "Data Analytics", note: "Excel · SQL · Power BI" },
  { icon: <FiCode />, label: "Frontend Dev", note: "React · Tailwind" },
  { icon: <FiCpu />, label: "Core EEE", note: "Electrical & Electronics" },
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-20 overflow-hidden">
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="absolute bottom-0 -left-32 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="section-container !py-0">
        <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-sm text-slate-400">Open to opportunities</span>
            </div>

            <h1 className="font-display text-4xl md:text-6xl font-bold text-slate-100 leading-[1.1]">
              Hey there,
              <br />
              I'm <span className="text-amber-400">{personal.name}</span>
            </h1>

            <p className="mt-5 text-slate-400 text-base md:text-lg max-w-lg">
              {personal.intro}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-slate-400">
              <a href={`mailto:${personal.email}`} className="flex items-center gap-2 hover:text-teal-400 transition-colors">
                <FiMail /> {personal.email}
              </a>
              <span className="flex items-center gap-2">
                <FiMapPin /> {personal.location}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href={personal.resumePath} target="_blank" rel="noopener noreferrer" className="btn-outline">
                View Resume
              </a>
              <a href={personal.resumePath} download className="btn-outline">
                <FiArrowDown /> Download Resume
              </a>
              <a href="#contact" className="text-sm font-semibold text-slate-300 hover:text-teal-400 transition-colors self-center">
                Contact Me →
              </a>
            </div>

            <div className="mt-8 flex gap-5 text-2xl text-slate-500">
              <a href={personal.github} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
                <FiGithub />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
                <FiLinkedin />
              </a>
            </div>
          </motion.div>

          {/* Right: photo with organic shape */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative justify-self-center"
          >
            <div className="relative h-72 w-64 md:h-96 md:w-80">
              {/* blob backdrop */}
              <div
                className="absolute -inset-4 bg-gradient-to-br from-teal-400/30 to-amber-500/40"
                style={{ borderRadius: "62% 38% 33% 67% / 62% 35% 65% 38%" }}
              />
              {/* photo */}
              <div
                className="relative h-full w-full overflow-hidden border-4 border-navy-700 bg-navy-800"
                style={{ borderRadius: "62% 38% 33% 67% / 62% 35% 65% 38%" }}
              >
                {/* Replace with your own photo at: src/assets/images/profile.jpg */}
                <img
                  src={personal.photo}
                  alt={personal.name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                <div className="hidden h-full w-full items-center justify-center text-slate-500 text-sm text-center px-8">
                  Add your photo at
                  <br />
                  src/assets/images/profile.jpg
                </div>
              </div>

              {/* floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-4 -left-6 bg-navy-800 border border-navy-700 rounded-2xl px-4 py-3 shadow-xl"
              >
                <p className="text-amber-400 font-display font-bold text-lg leading-none">2027</p>
                <p className="text-slate-400 text-xs mt-1">Graduating Year</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute -top-3 -right-3 bg-teal-400 text-navy-950 rounded-full h-16 w-16 flex flex-col items-center justify-center text-center shadow-xl"
              >
                <span className="font-display font-bold text-sm leading-none">8.33</span>
                <span className="text-[10px] leading-none mt-1">CGPA</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* mini services row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 grid sm:grid-cols-3 gap-4"
        >
          {miniServices.map((s) => (
            <div key={s.label} className="card flex items-center gap-4">
              <div className="h-11 w-11 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl shrink-0">
                {s.icon}
              </div>
              <div>
                <p className="text-slate-200 font-medium">{s.label}</p>
                <p className="text-slate-500 text-xs mt-0.5">{s.note}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
