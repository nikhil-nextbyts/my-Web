import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const nav1 = "bg-navbar-background/80 border";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Dashboard", to: "/dashboard" },
    { name: "Projects", to: "/projects" },
    { name: "GuestBook", to: "/guest" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <header className="fixed top-5 left-0 right-0 z-50 w-full px-4 ">
      <nav
        className={`mx-auto max-w-xl text-center rounded text-black  ${nav1} dark:text-white backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,.15)]`}
      >
        <div className="flex justify-end md:justify-center items-center px-6 py-2">
          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `relative py-1 text-sm transition-colors ${
                      isActive
                        ? "text-blue-600 dark:text-blue-400 font-medium"
                        : "text-gray-600 dark:text-gray-400 hover:text-text"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {/* underline indicator, only rendered on the active link */}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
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
        <motion.div
          className={`overflow-hidden  md:hidden ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ul className="flex flex-col gap-5 px-6 pb-6">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `relative py-1 text-sm transition-colors ${
                      isActive
                        ? "text-blue-600 dark:text-blue-400 font-medium"
                        : "text-gray-600 dark:text-gray-400 hover:text-text"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {/* underline indicator, only rendered on the active link */}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </motion.div>
      </nav>
    </header>
  );
}

export default Navbar;
