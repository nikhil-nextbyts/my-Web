import React from 'react'
import {Smile} from "lucide-react";
import HeroImage from "../components/HeroImage";

function Home() {
  return (
    <div>
      <section
        id="home"
        className="bg-background pt-36 grid grid-cols-1 md:grid-cols-5 gap-4 px-8 py-12"
      >
        <div className=" md:col-span-3 flex flex-col items-start">
          <h1 className="mt-8 text-5xl md:text-7xl font-bold tracking-tight">
            NIKHIL SAINI
          </h1>
          <p className="mt-2  text-xl">Developer</p>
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
      </section>
      <section id="about" className="bg-blue-700 mt-6 py-24">
        About me section Lorem ipsum dolor sit amet consectetur adipisicing
        elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing
        elit. Quisquam, quod.
      </section>
      <section id="projects" className="bg-blue-700 mt-6 py-24">
        Projects section Lorem ipsum dolor sit amet consectetur adipisicing
        elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing
        elit. Quisquam, quod.
      </section>
    </div>
  );
}

export default Home
