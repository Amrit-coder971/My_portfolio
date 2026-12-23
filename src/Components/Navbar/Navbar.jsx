
import React, { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#About" },
    { name: "Projects", link: "#Projects" },
    { name: "Contact", link: "#Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-transparent">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">

        <a href="#home" className="text-2xl font-bold text-white">
          A<span className="text-cyan-400">R</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:scale-110"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-5">
          <a
            href="https://github.com/Amrit-coder971"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-2xl text-gray-300 hover:text-cyan-400 transition-all duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/ashik-rana-7546b22a7/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-2xl text-gray-300 hover:text-cyan-400 transition-all duration-300"
          >
            <FaLinkedin />
          </a>
        </div>

        <button
          onClick={() => setMenu(!menu)}
          className="md:hidden text-white text-3xl"
          aria-label="Toggle navigation menu"
        >
          {menu ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {menu && (
        <div className="md:hidden bg-[#0b1120]/90 backdrop-blur-lg px-6 py-6">
          <div className="flex flex-col gap-5">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() => setMenu(false)}
                className="text-gray-300 hover:text-cyan-400 transition-all"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex gap-6 mt-6">
            <a
              href="https://github.com/Amrit-coder971"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl text-gray-300 hover:text-cyan-400"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/ashik-rana-7546b22a7/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl text-gray-300 hover:text-cyan-400"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
