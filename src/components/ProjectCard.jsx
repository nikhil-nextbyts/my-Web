import { Github, ExternalLink } from "lucide-react";

function ProjectCard({
  title,
  description,
  image,
  category,
  technologies,
  liveUrl,
  githubUrl,
  onReadMore,
}) {
  return (
    <div
      onClick={onReadMore}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-outline-variant bg-black text-white transition-all duration-500 hover:-translate-y-2 hover:border-primary-fixed/40 hover:shadow-[0_0_30px_rgba(0,255,255,0.15)] dark:glass-card"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <span className="absolute top-4 right-4 rounded-md border border-primary-fixed/30 bg-primary-fixed/20 px-3 py-1 text-xs font-semibold text-primary-fixed backdrop-blur-md">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Title */}
        <h3 className="line-clamp-2 h-16 text-start text-2xl font-semibold transition-colors duration-300 group-hover:text-primary-fixed">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-3 line-clamp-3 text-start text-sm leading-6 text-on-surface-variant">
          {description}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-primary-fixed/20 bg-primary-fixed/5 px-3 py-1 text-xs text-primary-fixed transition-all duration-300 hover:scale-105 hover:bg-primary-fixed/15"
            >
              {tech}
            </span>
          ))}

          {technologies.length > 3 && (
            <span className="rounded-full border border-primary-fixed/20 px-3 py-1 text-xs text-primary-fixed">
              +{technologies.length - 3}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-auto flex items-center justify-between pt-6">
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 rounded-lg bg-primary-fixed px-4 py-2 text-sm font-medium text-on-primary-fixed transition hover:scale-105 hover:opacity-90"
          >
            <ExternalLink size={16} />
            Live Demo
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center justify-center rounded-lg border border-outline-variant p-2 transition hover:border-primary-fixed hover:text-primary-fixed hover:scale-105"
          >
            <Github size={18} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
