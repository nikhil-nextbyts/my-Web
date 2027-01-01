import { useEffect, useState } from "react";
import { Mail, Github, Linkedin, Twitter, Smile, MapPin } from "lucide-react";

import flowers from "../../assets/flowers.png";
import ThemeToggle from "./Theme";
import NowPlaying from "../context/Callback";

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
            // eslint-disable-next-line no-unused-vars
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
