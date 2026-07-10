import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin, FiMapPin, FiSend } from "react-icons/fi";
import { personal } from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

const contactItems = [
  { icon: <FiMail />, label: personal.email, href: `mailto:${personal.email}`, color: "#2dd4bf" },
  { icon: <FiGithub />, label: "GitHub", href: personal.github, color: "#f5b344" },
  { icon: <FiLinkedin />, label: "LinkedIn", href: personal.linkedin, color: "#38bdf8" },
  { icon: <FiMapPin />, label: personal.location, href: null, color: "#f472b6" },
];

function FloatingField({ label, type = "text", value, onChange, textarea }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <div className="relative">
      <Tag
        type={type}
        required
        rows={textarea ? 4 : undefined}
        value={value}
        onChange={onChange}
        placeholder=" "
        className="peer w-full bg-transparent border-0 border-b-2 border-navy-700 focus:border-teal-400 outline-none text-slate-200 pt-5 pb-2 px-0 transition-colors resize-none"
      />
      <label
        className="absolute left-0 top-5 text-slate-500 text-sm transition-all duration-200
          peer-focus:top-0 peer-focus:text-xs peer-focus:text-teal-400
          peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_yye2tyj",
          template_id: "template_6xo1dsi",
          user_id: "6Xik2nqGotPpFoN1i",
          template_params: {
            name: form.name,
            email: form.email,
            message: form.message,
          },
        }),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-container">
      <SectionTitle
        eyebrow="Get In Touch"
        title="Contact"
        subtitle="Open to opportunities and collaborations."
      />

      <div className="grid md:grid-cols-[1fr_1.4fr] gap-8">
        {/* Left: glowing icon links */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 border border-navy-700 p-8 flex flex-col justify-center gap-6"
        >
          <p className="font-display text-xl font-semibold text-slate-100">Let's connect</p>
          <p className="text-slate-400 text-sm -mt-3">
            Reach out through any of these — I usually reply within a day.
          </p>

          <div className="flex flex-col gap-4">
            {contactItems.map((item) => {
              const content = (
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div
                    className="h-11 w-11 rounded-full flex items-center justify-center text-lg shrink-0 transition-transform group-hover:scale-110"
                    style={{ background: `${item.color}1a`, color: item.color }}
                  >
                    {item.icon}
                  </div>
                  <span className="text-slate-300 text-sm group-hover:text-slate-100 transition-colors break-all">
                    {item.label}
                  </span>
                </div>
              );
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </div>
        </motion.div>

        {/* Right: floating label form */}
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit}
          className="card space-y-7"
        >
          <FloatingField
            label="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <FloatingField
            label="Your Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <FloatingField
            label="Your Message"
            textarea
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <button type="submit" disabled={status === "sending"} className="btn-primary w-full justify-center disabled:opacity-60">
            <FiSend /> {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          {status === "sent" && (
            <p className="text-teal-400 text-sm text-center">
              Message sent! I'll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-400 text-sm text-center">
              Something went wrong. Please try emailing me directly.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
