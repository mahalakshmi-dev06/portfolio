import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personal, navLinks } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-navy-700 mt-10">
      <div className="section-container !py-10 grid md:grid-cols-3 gap-8 items-start">
        <div>
          <p className="font-display font-bold text-lg text-slate-100">
            Maha<span className="text-amber-400">.</span>
          </p>
          <p className="text-slate-500 text-sm mt-2">{personal.title}</p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-slate-400 hover:text-teal-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex gap-5 text-xl text-slate-400 md:justify-end">
          <a href={personal.github} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
            <FiGithub />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
            <FiLinkedin />
          </a>
          <a href={`mailto:${personal.email}`} className="hover:text-teal-400 transition-colors">
            <FiMail />
          </a>
        </div>
      </div>
      <p className="text-center text-slate-600 text-xs pb-6">
        © {new Date().getFullYear()} {personal.name}. All rights reserved.
      </p>
    </footer>
  );
}
