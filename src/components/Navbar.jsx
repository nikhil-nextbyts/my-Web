import { useState } from "react";
import { Menu, X } from "lucide-react";
import "../style/navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Dashboard", href: "#dashboard" },
    { name: "Projects", href: "#projects" },
    { name: "Guest Book", href: "#guest" },
  ];

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full px-4 ">
      <nav className="mx-auto max-w-xl rounded bg-navbar-background text-black dark:text-white border backdrop-blur-md shadow-lg">
        <div className="flex items-center justify-between px-6 py-2">


          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-gray-800 dark:text-white transition hover:text-text"
                >
                  {link.name}
                </a>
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
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 transition hover:text-white"
                >
                  {link.name}
                </a>
              </li>
            ))}

            <li>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="inline-block rounded-md bg-text px-4 py-2 text-center font-medium text-black transition hover:bg-gray-200"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;