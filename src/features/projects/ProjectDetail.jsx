import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github, Calendar, Clock } from "lucide-react";
import { getProjectBySlug, estimateReadTime } from "@shared/data/projectsData.js";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
  });
}

function ProjectDetail() {
  const { slug } = useParams();
  console.log(slug);
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <section className="min-h-screen bg-background text-text flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-semibold">Project not found</h1>
        <p className="mt-2 text-gray-400">
          That project doesn't exist, or the slug changed.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 text-blue-500 hover:underline"
        >
          <ArrowLeft size={16} /> Back to projects
        </Link>
      </section>
    );
  }

  const readTime = estimateReadTime(project);

  return (
    <article className="min-h-screen bg-background text-text px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm dark:text-gray-400 text-gray-900 hover:text-text transition-colors"
        >
          <ArrowLeft size={16} /> Back to projects
        </Link>

        <h1 className="mt-6 text-3xl md:text-4xl font-semibold">
          {project.title}
        </h1>
        <p className="mt-3 text-gray-400 max-w-2xl">{project.tagline}</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm dark:text-gray-500 text-gray-800 ">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} /> {formatDate(project.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} /> {readTime} min read
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 dark:bg-blue-500 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-md dark:hover:bg-blue-400 hover:bg-blue-700 transition-colors"
            >
              Live Demo <ExternalLink size={14} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 dark:bg-white/10 bg-gray-300 text-sm font-medium px-4 py-2 rounded-md dark:hover:bg-white/20 hover:bg-gray-400 transition-colors"
            >
              Code <Github size={14} />
            </a>
          )}
        </div>

        <div className="mt-10 aspect-video w-full rounded-lg overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-5xl font-mono text-white/15">
              {project.title.charAt(0)}
            </span>
          )}
        </div>

        <div className="mt-12 space-y-10 text-start">
          {project.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold">{section.heading}</h2>
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="dark:text-gray-300 text-gray-800 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-start">
          <h2 className="text-sm font-semibold dark:text-gray-400 text-gray-900 uppercase tracking-wide">
            Stack
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs dark:bg-white/10 bg-black/10 text-gray-800 px-2.5 py-1 rounded-md dark:text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectDetail;
