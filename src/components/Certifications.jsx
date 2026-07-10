import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiAward, FiRotateCw, FiX, FiArrowLeft, FiImage } from "react-icons/fi";
import { certifications, achievements } from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

function CertificationCard({ cert, index, onImageClick }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="h-56 [perspective:1000px]"
    >
      <div
        onClick={() => setFlipped(!flipped)}
        className="relative h-full w-full cursor-pointer transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <div className="absolute inset-0 card flex flex-col items-center justify-center text-center gap-3 [backface-visibility:hidden]">
          <span className="text-[10px] uppercase tracking-widest text-teal-400 font-semibold">
            Certification
          </span>
          <div className="h-11 w-11 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl">
            <FiAward />
          </div>
          <p className="text-slate-100 font-display font-medium text-sm px-2">{cert.name}</p>
          <p className="text-slate-600 text-[10px] flex items-center gap-1">
            <FiRotateCw /> Click to flip
          </p>
        </div>

        <div
          className="absolute inset-0 rounded-2xl border-2 border-dashed border-amber-400/40 bg-navy-900 flex flex-col items-center justify-center text-center gap-2 px-5 [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="h-9 w-9 rounded-full bg-teal-400/10 text-teal-400 flex items-center justify-center text-base mb-1">
            <FiAward />
          </div>
          <p className="text-amber-400 text-xs font-semibold">{cert.issuer}</p>
          <p className="text-slate-300 text-xs leading-relaxed">Score: {cert.score}</p>

          {cert.image && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onImageClick(cert.image, cert.name);
              }}
              className="mt-2 text-[11px] px-3 py-1 rounded-full border border-slate-500/40 text-slate-300 hover:text-white hover:border-slate-300 transition"
            >
              View Certificate
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function AchievementsSummaryCard({ index, onExpand }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      onClick={onExpand}
      className="h-56 [perspective:1000px] cursor-pointer"
    >
      <div className="card h-full w-full flex flex-col items-center justify-center text-center gap-3">
        <span className="text-[10px] uppercase tracking-widest text-teal-400 font-semibold">
          Achievements
        </span>
        <div className="h-11 w-11 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl">
          <FiAward />
        </div>
        <p className="text-slate-100 font-display font-medium text-sm px-2">
          3 Awards & Recognitions
        </p>
        <p className="text-slate-600 text-[10px] flex items-center gap-1">
          <FiRotateCw /> Click to view
        </p>
      </div>
    </motion.div>
  );
}

function AchievementMiniCard({ achievement, index, onImageClick }) {
  const [flipped, setFlipped] = useState(false);
  const images = achievement.images || [];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: index * 0.1 }}
      className="h-56 [perspective:1000px]"
    >
      <div
        className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <div
          onClick={() => setFlipped(true)}
          className="absolute inset-0 card flex flex-col items-center justify-center text-center gap-3 cursor-pointer [backface-visibility:hidden]"
        >
          <span className="text-[10px] uppercase tracking-widest text-teal-400 font-semibold">
            {achievement.rank}
          </span>
          <div className="h-11 w-11 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl">
            <FiAward />
          </div>
          <p className="text-slate-100 font-display font-medium text-sm px-2 line-clamp-3">
            {achievement.title}
          </p>
          <p className="text-slate-600 text-[10px] flex items-center gap-1">
            <FiRotateCw /> Click to flip
          </p>
        </div>

        <div
          onClick={() => setFlipped(false)}
          className="absolute inset-0 rounded-2xl border-2 border-dashed border-amber-400/40 bg-navy-900 flex flex-col items-center justify-center text-center gap-2 px-5 cursor-pointer [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="h-9 w-9 rounded-full bg-teal-400/10 text-teal-400 flex items-center justify-center text-base mb-1">
            <FiAward />
          </div>
          {achievement.org && (
            <p className="text-amber-400 text-xs font-semibold">{achievement.org}</p>
          )}
          <p className="text-slate-300 text-xs leading-relaxed">{achievement.title}</p>

          {images.length > 0 && (
            <div className="flex gap-2 mt-2 flex-wrap justify-center">
              {images.map((img, i) => (
                <button
                  key={img}
                  onClick={(e) => {
                    e.stopPropagation();
                    onImageClick(img, `${achievement.rank} — ${achievement.title}`);
                  }}
                  className="flex items-center gap-1 text-[11px] px-3 py-1 rounded-full border border-slate-500/40 text-slate-300 hover:text-white hover:border-slate-300 transition"
                >
                  <FiImage size={11} />
                  {images.length > 1 ? `Photo ${i + 1}` : "View Photo"}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ImageLightbox({ image, title, onClose }) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-navy-900 rounded-2xl border border-slate-700 p-4"
          >
            <button
              onClick={onClose}
              className="absolute -top-3 -right-3 h-9 w-9 rounded-full bg-slate-800 text-slate-200 flex items-center justify-center hover:bg-slate-700"
            >
              <FiX />
            </button>
            <img src={image} alt={title} className="w-full h-auto rounded-xl object-contain" />
            <p className="text-slate-300 text-sm text-center mt-3">{title}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Certifications() {
  const [view, setView] = useState("summary");
  const [lightbox, setLightbox] = useState({ image: null, title: "" });

  return (
    <section id="certifications" className="section-container">
      <SectionTitle
        eyebrow="Recognition"
        title="Certifications & Achievements"
        subtitle="Click a card to flip and see details."
      />

      <AnimatePresence mode="wait">
        {view === "summary" ? (
          <motion.div
            key="summary"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {certifications.map((cert, i) => (
              <CertificationCard
                key={cert.name}
                cert={cert}
                index={i}
                onImageClick={(image, title) => setLightbox({ image, title })}
              />
            ))}
            <AchievementsSummaryCard
              index={certifications.length}
              onExpand={() => setView("achievements")}
            />
          </motion.div>
        ) : (
          <motion.div
            key="achievements"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.35 }}
          >
            <button
              onClick={() => setView("summary")}
              className="mb-5 flex items-center gap-2 text-xs text-slate-400 hover:text-white transition"
            >
              <FiArrowLeft /> Back
            </button>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((a, i) => (
                <AchievementMiniCard
                  key={a.rank}
                  achievement={a}
                  index={i}
                  onImageClick={(image, title) => setLightbox({ image, title })}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ImageLightbox
        image={lightbox.image}
        title={lightbox.title}
        onClose={() => setLightbox({ image: null, title: "" })}
      />
    </section>
  );
}
