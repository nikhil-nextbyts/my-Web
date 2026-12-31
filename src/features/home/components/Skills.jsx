import React from "react";
import "@shared/style/music.css";

const skills = [
  "REACT",
  "TYPESCRIPT",
  "NODE.JS",
  "POSTGRESQL",
  "DOCKER",
  "AWS",
  "GRAPHQL",
  "REACT",
  "MYSQL",
  "MONGODB",
  "LINUX",
  "EXPRESS.JS"
];

function Skills() {
  return (
    <section className="py-4 border-y border-outline-variant/20 bg-surface-container-lowest/50 backdrop-blur-sm overflow-hidden">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-content flex gap-12 md:gap-24 items-center">
          {[...skills, ...skills].map((skill, index) => (
            <span
              key={index}
              className="whitespace-nowrap cursor-default transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:text-cyan-300 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] "
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>       
  );
}

export default React.memo(Skills);
