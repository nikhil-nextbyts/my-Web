// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useState } from "react";
import HeroImage from "../components/HeroImage";
import Skills from "../components/Skills.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../context/projects.js";
import ProjectModal from "../context/ProjectModal.jsx";
import Terminal from "../components/Terminal.jsx";

function Home() {
  const [selectedProject, setSelectedProject] = useState(null);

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

      {/* skills */}

      <motion.section
        id="skills"
        className="py-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-start text-3xl mb-4">Skills</h2>
        <Skills />
      </motion.section>

      {/* projects */}

      <motion.section
        id="projects"
        className="py-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-start mb-6 text-3xl">Featured Projects</h2>

        <div className="grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="h-full"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
            >
              <ProjectCard
                {...project}
                onReadMore={() => setSelectedProject(project)}
              />
            </motion.div>
          ))}
        </div>
        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </motion.section>

      {/* terminal */}

      <Terminal />
    </div>
  );
}

export default Home;
