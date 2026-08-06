import { useState, useMemo } from "react";
import { Search } from "lucide-react";

const PROJECTS = [
  {
    title: "CineTrack",
    description:
      "Full-stack movie & series tracker with watchlists and update notifications.",
    stack: ["React", "Node.js", "Express", "MySQL"],
    order: 5,
  },
  {
    title: "AI Telegram Chatbot",
    description:
      "Webhook-based Telegram bot with per-user conversation memory.",
    stack: ["Node.js", "Express", "Gemini API"],
    order: 4,
  },
  {
    title: "AI Real-Time Gym Trainer",
    description:
      "Real-time pose tracking that gives live feedback on workout form.",
    stack: ["Python", "Streamlit", "MediaPipe"],
    order: 3,
  },
  {
    title: "College Memories",
    description:
      "Invite-only photo archive for a graduating class, with a public gallery view.",
    stack: ["React", "Firebase", "Cloudinary"],
    order: 2,
  },
  {
    title: "E-Commerce MVP",
    description:
      "Storefront + React Native app for a real business, with Razorpay checkout.",
    stack: ["React", "React Native", "Node.js"],
    order: 1,
  },
];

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
    <section className="min-h-screen bg-background text-text flex flex-col items-center px-6 py-20">
      <div className="max-w-7xl mx-auto flex flex-col">
        <div className="mt-20 text-start max-w-2xl">
          <h1 className="text-3xl">Projects</h1>
          <p className="mt-4 text-gray-400">
            Here are some of the projects I've worked on. Each project
            represents a unique challenge and learning experience.
          </p>
        </div>

        <div className="flex flex-col place-items-center mt-10 w-full">
          <div className="w-full border-t border-b border-white ">
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-6 ">
              {headData.map((item) => (
                <li key={item.head} className="p-2">
                  <h2 className="text-lg font-semibold">{item.head}</h2>
                  <p className="text-sm text-blue-500 ">{item.data}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between w-full">
            <div className="bg-white/25 py-2 px-2 rounded-md flex place-items-center justify-between flex-1 mr-10">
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
                  <option key={opt.value} value={opt.value} className="bg-gray-600">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <li
                key={project.title}
                className="bg-white/5 border border-white/10 rounded-lg p-5 hover:border-white/25 transition-colors"
              >
                <h3 className="font-semibold text-lg">{project.title}</h3>
                <p className="mt-2 text-sm text-gray-400">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-white/10 px-2 py-1 rounded-md text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          {visibleProjects.length === 0 && (
            <p className="mt-10 text-center text-gray-400">
              No projects match "{query}".
            </p>
          )}

        </div>
      </div>
    </section>
  );
}

export default ProjectPage;
