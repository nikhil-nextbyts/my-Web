import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import { projectData as PROJECTS } from "@shared/data/projectsData.js";
import { motion } from "framer-motion";

const headData = [
  { head: "Build shiped", data: "5" },
  { head: "Core stack", data: "MERN" },
  { head: "Live in production", data: "2" },
  { head: "Exploring", data: "3" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "az", label: "A–Z" },
  { value: "za", label: "Z–A" },
];

function sortProjects(projects, sortBy) {
  const sorted = [...projects];
  switch (sortBy) {
    case "oldest":
      return sorted.sort((a, b) => a.order - b.order);
    case "az":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "za":
      return sorted.sort((a, b) => b.title.localeCompare(a.title));
    case "newest":
    default:
      return sorted.sort((a, b) => b.order - a.order);
  }
}

function ProjectPage({ projects = PROJECTS }) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? projects.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.stack.some((tech) => tech.toLowerCase().includes(q)),
        )
      : projects;
    return sortProjects(filtered, sortBy);
  }, [projects, query, sortBy]);

  return (
    <motion.section className="min-h-screen bg-background text-text flex flex-col items-center px-6 py-20">
      <motion.div
        className="max-w-7xl mx-auto flex flex-col"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <motion.div
          className="mt-20 text-start max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h1 className="text-3xl font-mono">Projects</h1>
          <p className="mt-4 text-gray-800 dark:text-gray-400">
            Here are some of the projects I've worked on. Each project
            represents a unique challenge and learning experience.
          </p>
        </motion.div>

        <div className="flex flex-col place-items-center mt-10 w-full">
          <div className="w-full border-t border-b dark:border-white border-gray-600  ">
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-6 ">
              {headData.map((item) => (
                <li key={item.head} className="p-2">
                  <h2 className="text-lg font-semibold">{item.head}</h2>
                  <p className="text-sm text-blue-600 ">{item.data}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between w-full">
            <div className="bg-white/5 border border-white/10 backdrop-blur-md py-2 px-2 rounded-md flex place-items-center justify-between flex-1 mr-10 shadow-sm shadow-black/10">
              <Search size={20} className="h-5 w-5 text-gray-400" />
              <input
                type="search"
                className="border-none outline-none ml-2 w-full focus:ring-0 px-2 placeholder:text-gray-400"
                placeholder="Search projects..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div>
              <select
                name="options"
                id="options"
                className="w-full py-2 px-2 bg-white/25 border-none rounded-md shadow-sm outline-none"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                {SORT_OPTIONS.map((opt) => (
                  <option
                    key={opt.value}
                    value={opt.value}
                    className="bg-gray-600"
                  >
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* project card here */}

          <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <li
                key={project.slug}
                className="bg-gray-50 dark:bg-white/5 border border-white/10 rounded-lg p-5 hover:border-white/25 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-start shadow-md shadow-black/10 group"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="flex flex-col items-start justify-between gap-6 -mx-3 px-3 py-1 rounded-md transition-colors"
                >
                  <motion.div
                    className="relative aspect-video overflow-hidden mb-2"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <motion.img
                      src={project.image}
                      alt={`${project.title} project screenshot`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      viewport={{ once: true }}
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </motion.div>
                  <h3 className="font-semibold text-lg">{project.title}</h3>
                  <p className="mt-2 text-sm text-gray-500 line-clamp-3">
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
                </Link>
              </li>
            ))}
          </ul>
          {visibleProjects.length === 0 && (
            <p className="mt-10 text-center text-gray-400">
              No projects match "{query}".
            </p>
          )}
        </div>
      </motion.div>
    </motion.section>
  );
}

export default ProjectPage;
