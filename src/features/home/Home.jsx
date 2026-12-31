// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import HeroImage from "./components/HeroImage";
import Skills from "./components/Skills";
import { projects } from "@shared/data/projectsData.js";
import Terminal from "@/shared/components/Terminal";

function Home() {
  return (
    <div>
      <motion.section
        id="home"
        className="bg-background pt-36 grid grid-cols-1 md:grid-cols-5 gap-4 py-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="md:col-span-3 flex flex-col items-start">
          <h1 className="mt-8 text-5xl md:text-7xl font-bold tracking-tight">
            NIKHIL SAINI
          </h1>
          <p className="mt-2 text-xl">Developer</p>
          <p className="mt-6 text-wrap text-sm text-text text-left ">
            I'm an MCA student passionate about building scalable full-stack web
            applications with React, Node.js, Express, and MySQL. I enjoy
            solving real-world problems and continuously learning modern
            technologies.
          </p>
        </div>
        <div className=" md:col-span-2 flex items-center justify-center">
          <HeroImage />
        </div>
      </motion.section>

      <motion.section
        id="skills"
        className="py-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-start text-3xl mb-4 font-mono">Skills</h2>
        <Skills />
      </motion.section>

      <motion.section
        id="projects"
        className="py-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-start mb-6 text-3xl font-mono">
          Featured Projects
        </h2>

        <ul className="">
          <li className="flex gap-6">
            {projects.map((project) => (
              <Link
                to={`/projects/${project.slug}`}
                className=" py-1 rounded-md hover:bg-white/5 hover:-translate-y-2 hover:shadow-xl transition-all"
              >
                <motion.div
                  className="shadow-md shadow-black/20 rounded-md py-6 px-2 text-start"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="relative h-56 overflow-hidden mb-2">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                  <h3 className="font-semibold text-lg">{project.title}</h3>
                  <p className="mt-2 text-sm text-gray-500">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-black/5 dark:bg-white/10 px-2 py-1 rounded-md text-gray-500"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Link>
            ))}
          </li>
        </ul>
      </motion.section>

      <Terminal />
    </div>
  );
}

export default Home;
