import project1 from "../assets/cinetrack.png";
import project2 from "../assets/20260705_193132.jpg";
import project3 from "../assets/20260706_193833.jpg";

//https://329zmtlr-5173.inc1.devtunnels.ms/

export const projects = [
  {
    id: 1,
    title: "CineTrack",
    description:
      "A full-stack movie tracking web application that allows users to search, track, and manage their personal movie watchlist using real-time movie data",
    image: project1,
    category: "Entertainment",
    technologies: ["React.js", "Node.js", "MySql"],
    liveUrl: "https://cine-track-eight.vercel.app/",
    githubUrl: "https://github.com/nikhil-nextbyts/CineTrack.git",
  },
  {
    id: 2,
    title: "An AI-automated attendance system",
    description:
      "An AI-powered facial recognition web app that automates attendance to eliminate manual errors and proxy marking",
    image: project2,
    category: "EdTech",
    technologies: ["React.js", "Node.js", "FastApi", "MySql"],
    liveUrl: "#",
    githubUrl: "https://github.com/nikhil-nextbyts/face_attendance.git",
  },
  {
    id: 3,
    title: "Conrrency Converter",
    description: "That's convert courrency using real time exchange rates.",
    image: project3,
    category: "SAAS",
    technologies: ["React", "Tailwind"],
    liveUrl: "#",
    githubUrl: "https://github.com/nikhil-nextbyts/Currency-Converter.git",
  },
];
