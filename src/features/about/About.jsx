import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Download,
  Mail,
} from "lucide-react";
import picture from "../../assets/my_photo.png";
import {motion} from "framer-motion";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <motion.section
      id="about"
      className="min-h-screen bg-background text-text flex items-center px-6 py-20"
    >
      <motion.div
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="text-start">
          <h3 className="text-3xl md:text-5xl uppercase leading-tight">
            Hi,
            <br />I am
          </h3>

          <h1 className="mt-2 text-5xl md:text-7xl font-black uppercase tracking-tight ">
            Nikhil Saini
          </h1>

          <p className="mt-4 ml-1 text-xl text-neutral-600 font-medium">
            Full Stack Developer
          </p>

          <div className="ml-1 mt-8 max-w-xl space-y-6 dark:text-neutral-400 text-neutral-900 ">
            <p className="text-lg leading-8 ">
              I'm an MCA student and Full Stack Developer passionate about
              building modern, scalable, and user-friendly web applications. My
              primary stack includes React, Node.js, Express, MySQL, and
              MongoDB.
            </p>

            <p className="text-lg leading-8 ">
              I enjoy transforming ideas into real products by combining clean
              UI with efficient backend systems. Every project is an opportunity
              to learn something new and become a better developer.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="../public/nikhil_V3.0.pdf"
              download
              className="flex items-center gap-2 rounded-lg bg-black dark:bg-white text-white dark:text-black px-6 py-3 font-medium transition hover:bg-neutral-800 dark:hover:bg-neutral-200"
            >
              <Download size={18} />
              Resume
            </a>

            <Link
                to={"/contact"}
              className="flex items-center gap-2 rounded-lg border border-black dark:border-white px-6 py-3 font-medium transition hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black"
            >
              <Mail size={18} />
              Contact Me
            </Link>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-6">
            <a
              href="https://github.com/nikhil-nextbyts"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github
                size={26}
                className="transition duration-300 hover:scale-110 hover:-translate-y-1"
              />
            </a>

            <a
              href="https://linkedin.com/in/nikhil-saini-0a0b59223"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin
                size={26}
                className="transition duration-300 hover:scale-110 hover:-translate-y-1"
              />
            </a>

            <a
              href="https://twitter.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
            >
              <Twitter
                size={26}
                className="transition duration-300 hover:scale-110 hover:-translate-y-1"
              />
            </a>

            <a
              href="https://instagram.com/nikhil_sain_i"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition duration-300 hover:scale-110 hover:-translate-y-1 font-insta font-bold"
            >
              instagram
            </a>
          </div>
        </div>

        <div className="flex justify-center ">
          <div className="relative">
            <motion.img
              src={picture}
              alt="Portrait of Nikhil Saini"
              className="w-full max-w-sm rounded-md object-cover shadow-2xl shadow-blue-500/40 mb-20"
              whileHover={{ rotate: 6 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            />
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
