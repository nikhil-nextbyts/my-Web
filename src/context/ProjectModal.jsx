import { X, Github, ExternalLink } from "lucide-react";

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-xl bg-background p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="ml-auto block">
          <X />
        </button>

        <img
          src={project.image}
          alt={project.title}
          className="mb-6 h-72 w-full rounded-lg object-cover"
        />

        <h2 className="mb-4 text-3xl font-bold">{project.title}</h2>

        <p className="mb-6">{project.description}</p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-full border px-3 py-1 text-sm">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded bg-primary-fixed px-4 py-2"
          >
            <ExternalLink size={18} />
            Live Demo
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded border px-4 py-2"
          >
            <Github size={18} />
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
