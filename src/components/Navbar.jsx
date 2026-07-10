import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { navLinks, personal } from "../data/portfolioData";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors ${
        scrolled ? "bg-navy-950/90 backdrop-blur-md border-b border-navy-700" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">
        <a href="#home" className="font-display font-bold text-lg text-slate-100">
          Maha<span className="text-amber-400">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-slate-300 hover:text-teal-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href={personal.resumePath}
            download
            className="text-sm font-semibold text-navy-950 bg-amber-500 hover:bg-amber-400 px-4 py-2 rounded-full transition-colors"
          >
            Resume
          </a>
          <ThemeToggle dark={dark} setDark={setDark} />
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle dark={dark} setDark={setDark} />
          <button onClick={() => setOpen(!open)} className="text-slate-200 text-2xl">
            {open ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="md:hidden bg-navy-900 border-t border-navy-700 px-6 py-4 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-teal-400"
            >
              {link.name}
            </a>
          ))}
          <a href={personal.resumePath} download className="btn-primary w-fit">
            Resume
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
