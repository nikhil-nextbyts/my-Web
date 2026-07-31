/* eslint-disable no-unused-vars */
// import {
//   Mail,
//   Github,
//   Linkedin,
//   Twitter,
//   Smile,
//   MapPin,
// } from "lucide-react";
// import flowers from "../assets/flowers.png";
// import { useState, useEffect } from "react";
// import ThemeToggle  from "../components/Theame.jsx";
// import NowPlaying from "../context/spotify.jsx";

// function Footer() {
//   let baseURL = import.meta.env.VITE_WEATHER_URL;
//   let apiKey = import.meta.env.VITE_Weather_API;
//   let city = import.meta.env.VITE_CITY;

//   const [temp, setTemp] = useState("Loading...");

//   useEffect(() => {
//     const url = `${baseURL}?q=${encodeURIComponent(
//       city,
//     )}&units=metric&appid=${apiKey}`;

//     fetch(url)
//       .then((response) => response.json())
//       .then((data) => {
//         setTemp(`${Math.round(data.main.temp)}°C`);
//       })
//       .catch((err) => {
//         console.error(err);
//       });
//   }, [baseURL, apiKey, city]);

//   return (
//     <footer className="w-full max-w-5xl mx-auto text-text bg-background pt-12 px-6">
//       <div className="justify-between mb-4 px-2 md:flex">
//         <NowPlaying />
//         <div>
//           <div className="border rounded py-2 px-3 bg-card text-text">
//             {temp}
//             <MapPin size={16} className="inline-block ml-2" />
//             Mathura, India
//           </div>
//         </div>
//       </div>
//       <div className=" mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//         <div className="space-y-4 flex flex-col items-start justify-center">
//           <h2 className="text-2xl font-bold tracking-tight text-text">
//             Nikhil Saini
//           </h2>
//           <p className="text-text text-sm text-justify">
//             Design-driven developer focused on building functional and beautiful
//             web experiences.
//           </p>
//           <div className="">
//             <ul className="space-y-2 text-text text-sm list-none flex gap-4">
//               <li>
//                 <a
//                   href="https://github.com/nikhil-nextbyts"
//                   className="dark:hover:text-white hover:text-blue-500 transition-colors"
//                   aria-label="GitHub Profile"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   <Github size={22} />
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="https://www.linkedin.com/in/nikhil-saini-0a0b59223"
//                   className="dark:hover:text-white hover:text-blue-500 transition-colors"
//                   aria-label="Linkedin Profile"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   <Linkedin size={22} color="blue" strokeWidth={2} />
//                 </a>
//               </li>
//               <li className="">
//                 <a
//                   href="#"
//                   className="dark:hover:text-white hover:text-blue-500 transition-colors"
//                   aria-label="Twitter Profile"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   <Twitter size={22} color="blue" />
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="mailto:nikhil.nextbyts@gmail.com"
//                   className="dark:hover:text-white hover:text-blue-500 transition-colors"
//                   aria-label="Email Profile"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   <Mail size={22} color="red" />
//                 </a>
//               </li>
//             </ul>
//           </div>
//         </div>

//         <div className="flex justify-around ">
//           <div className="flex flex-col items-center py-2">
//             <h3 className="mb-2 font-semibold text-lg">General</h3>
//             <ul className="space-y-2 text-text text-sm font-medium list-none flex gap-1 text-justify flex-col">
//               <li>
//                 <a href="#" className="hover:text-blue-900  transition-colors">
//                   Home
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-blue-900 transition-colors">
//                   Blog
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-blue-900 transition-colors">
//                   Projects
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-blue-900 transition-colors">
//                   Library
//                 </a>
//               </li>
//             </ul>
//           </div>
//         </div>

//         <div className="flex justify-center items-center">
//           <div className="">
//             <Smile size={150} strokeWidth={0.6} color="yellow" />
//           </div>
//         </div>
//       </div>

//       <div className="flex justify-between border-t px-2 border-gray-800 mt-6 py-2">
//         <div>
//           <p className="text-sm text-text">
//             &copy; {new Date().getFullYear()} Nikhil Saini. All rights
//             reserved.
//           </p>
//         </div>
//         <div className="flex items-center">
//           <div className="mr-4 text-sm text-text">
//             <p>from the country visit</p>
//           </div>
//           <ThemeToggle />
//         </div>
//       </div>
//       <img src={flowers} alt="" aria-hidden="true" />
//     </footer>
//   );
// }

// export default Footer;

import { useEffect, useState } from "react";
import { Mail, Github, Linkedin, Twitter, Smile, MapPin } from "lucide-react";

import flowers from "../assets/flowers.png";
import ThemeToggle from "../components/Theame";
import NowPlaying from "../context/spotify";

function Footer() {
  const baseURL = import.meta.env.VITE_WEATHER_URL;
  const apiKey = import.meta.env.VITE_Weather_API;
  const city = import.meta.env.VITE_CITY;

  const [temp, setTemp] = useState("--°C");

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/nikhil-nextbyts",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/nikhil-saini-0a0b59223",
      label: "LinkedIn",
    },
    {
      icon: Twitter,
      href: "#",
      label: "Twitter",
    },
    {
      icon: Mail,
      href: "mailto:nikhil.nextbyts@gmail.com",
      label: "Email",
    },
  ];

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "Blog", href: "#blog" },
    { name: "Library", href: "#library" },
  ];

  useEffect(() => {
    async function fetchWeather() {
      try {
        const response = await fetch(
          `${baseURL}?q=${encodeURIComponent(
            city,
          )}&units=metric&appid=${apiKey}`,
        );

        if (!response.ok) throw new Error("Weather request failed");

        const data = await response.json();

        if (!data.main) {
          setTemp("--°C");
          return;
        }

        setTemp(`${Math.round(data.main.temp)}°C`);
      } catch (err) {
        console.error(err);
        setTemp("--°C");
      }
    }

    fetchWeather();
  }, [baseURL, apiKey, city]);

  return (
    <footer className="w-full max-w-6xl mx-auto px-6 pt-12 text-text bg-background">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <NowPlaying />

        <div className="flex items-center gap-2 rounded-lg border bg-card px-4 py-2">
          <span>{temp}</span>

          <MapPin size={16} className="text-primary-fixed" />

          <span>Mathura, India</span>
        </div>
      </div>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

        <div className="space-y-4 text-start">
          <h2 className="text-2xl font-bold">Nikhil Saini</h2>

          <p className="text-sm text-text">
            Design-driven developer focused on building functional and beautiful
            web experiences.
          </p>

          <div className="flex gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:text-primary-fixed"
              >
                <Icon size={22} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div>
            <h3 className="mb-3 text-lg font-semibold">Navigation</h3>

            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-primary-fixed"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <Smile size={150} strokeWidth={0.6} className="text-primary-fixed" />
        </div>
      </div>

      <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-outline-variant py-4">
        <p className="text-sm">
          © {new Date().getFullYear()} Nikhil Saini. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          <span className="text-sm">Made with ❤️ in Mathura, India</span>

          <ThemeToggle />
        </div>
      </div>

      <img
        src={flowers}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="mt-8"
      />
    </footer>
  );
}

export default Footer;
