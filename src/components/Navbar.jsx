import "../style/navbar.css";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Projects", href: "/projects" },
    { name: "GuestBook", href: "/guest" },
  ];

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full px-4 ">
      <nav className="mx-auto max-w-xl rounded bg-navbar-background/80 text-black dark:text-white border backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,.15)]">
        <div className="flex md:justify-between items-center px-6 py-2">
          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.href}
                  className="text-gray-800 dark:text-white transition hover:text-text"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}

            <li>
              <a href="#contact" className="">
                <button className="nav-btn rounded-md px-3 py-1 text-sm font-medium text-black transition bg-blue-400">
                  Contact
                </button>
              </a>
            </li>
          </ul>

          {/* Mobile Hamburger */}
          <button
            className="text-text md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-5 px-6 pb-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 transition hover:text-white"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}

            <li>
              <NavLink
                to="#contact"
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="inline-block rounded-md bg-text px-4 py-2 text-center font-medium text-black transition hover:bg-gray-200"
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;