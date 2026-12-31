// src/pages/Contact.jsx
//
// Route: /contact
// Sends email straight from the browser via EmailJS — no backend needed,
// same "works now, upgrade later" pattern as useWakaTime. EmailJS's public
// key is designed to be exposed client-side (unlike a real API secret), so
// this is safe to ship as-is. Once your backend exists, you could instead
// POST to your own /api/contact route that sends via Nodemailer — same
// swap-the-implementation idea as the WakaTime BASE_URL change.
//
// Setup:
//   npm install @emailjs/browser
//   Create a free account at emailjs.com, set up a service + template,
//   then add to your .env:
//     VITE_EMAILJS_SERVICE_ID=...
//     VITE_EMAILJS_TEMPLATE_ID=...
//     VITE_EMAILJS_PUBLIC_KEY=...

import { useState } from "react";
import {motion} from "framer-motion";
// import emailjs from "@emailjs/browser";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "-";
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "-";
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "-";

const SOCIALS = [
  { label: "Email", href: "mailto:you@example.com", icon: Mail }, // replace with your real email
  { label: "GitHub", href: "https://github.com/nikhil-nextbyts", icon: Github },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/your-handle",
    icon: Linkedin,
  }, // replace with your real profile
];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required";
  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email";
  }
  if (!values.message.trim()) errors.message = "Message can't be empty";
  return errors;
}

function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((err) => ({ ...err, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: values.name,
          from_email: values.email,
          message: values.message,
        },
        PUBLIC_KEY,
      );
      setStatus("success");
      setValues({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <motion.section
      className="min-h-screen bg-background text-text px-6 py-24 text-start"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-semibold font-mono">Get in touch</h1>
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          Have a project in mind, an opportunity, or just want to say hi? Send a
          message and I'll get back to you.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 flex flex-col gap-5"
        >
          <div>
            <label
              htmlFor="name"
              className="text-sm text-gray-600 dark:text-gray-400"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="mt-1.5 w-full rounded-md bg-black/3 dark:bg-white/5 border border-gray-500/20 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.name && (
              <p id="name-error" className="mt-1 text-xs text-red-500">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="text-sm text-gray-600 dark:text-gray-400"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="mt-1.5 w-full rounded-md bg-black/3 dark:bg-white/5 border border-gray-500/20 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && (
              <p id="email-error" className="mt-1 text-xs text-red-500">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="message"
              className="text-sm text-gray-600 dark:text-gray-400"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={handleChange}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="mt-1.5 w-full rounded-md bg-black/3 dark:bg-white/5 border border-gray-500/20 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            {errors.message && (
              <p id="message-error" className="mt-1 text-xs text-red-500">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-800 dark:bg-blue-500 dark:hover:bg-blue-400 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors"
          >
            {status === "sending" ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending...
              </>
            ) : (
              <>
                <Send size={16} /> Send message
              </>
            )}
          </button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 size={16} /> Message sent — thanks for reaching out.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-500">
              Something went wrong. Try again, or email me directly below.
            </p>
          )}
        </form>

        <div className="mt-12 pt-8 border-t border-gray-500/10">
          <h2 className="text-md text-gray-600 dark:text-gray-400 mb-4">
            Or find me directly
          </h2>
          <div className="flex gap-4">
            {SOCIALS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={social.label}
                  className="p-2.5 rounded-md bg-black/3 dark:bg-white/5 border border-gray-500/20 text-gray-600 dark:text-gray-400 hover:text-blue-500 hover:border-blue-500/40 transition-colors"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default Contact;
