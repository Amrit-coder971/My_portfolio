
import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contactme = () => {
  return (
    <section
      id="Contact"
      className="relative w-full min-h-screen bg-[#0b1120] text-white px-6 md:px-12 lg:px-20 py-20 overflow-hidden"
    >

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] -top-20 -left-20 animate-[glowMove_8s_ease-in-out_infinite]" />

        <div className="absolute w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] bottom-0 right-0 animate-[glowMove_10s_ease-in-out_infinite]" />

        <div className="absolute w-72 h-72 bg-blue-600/10 rounded-full blur-[100px] top-1/2 left-1/2 animate-[float_8s_ease-in-out_infinite]" />

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

      </div>

      <div className="relative z-10 max-w-6xl mx-auto">

        <div className="text-center mb-14 animate-[fadeUp_1s_ease-out]">

          <h1 className="text-3xl md:text-5xl font-bold">
            Contact <span className="text-cyan-400">Me</span>
          </h1>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            Feel free to contact me for any project, collaboration, or
            opportunity. I would love to hear from you.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          <div className="bg-[#111827]/80 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-gray-800 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee30] transition-all duration-500 animate-[slideLeft_1.2s_ease-out]">

            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              Let's <span className="text-cyan-400">Connect</span>
            </h2>

            <div className="space-y-7">

              <a
                href="mailto:cbro1799@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/20 group-hover:bg-cyan-400/20 transition-all duration-300">
                  <FaEnvelope className="text-cyan-400 text-xl group-hover:scale-110 transition" />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <p className="text-white text-sm md:text-base group-hover:text-cyan-400 transition">
                    cbro1799@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/20">
                  <FaMapMarkerAlt className="text-cyan-400 text-xl" />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="text-white text-sm md:text-base">
                    Tilottama, Rupandehi, Nepal
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-10">

              <h3 className="text-gray-400 text-sm mb-5">
                Connect with me
              </h3>

              <div className="flex flex-wrap gap-4">

                <a
                  href="https://github.com/Amrit-coder971"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex items-center gap-3 px-5 py-3 rounded-xl bg-[#0b1120] border border-gray-700 text-gray-300 hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_15px_#22d3ee30] hover:-translate-y-1 transition-all duration-300"
                >
                  <FaGithub className="text-xl" />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/ashik-rana-7546b22a7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex items-center gap-3 px-5 py-3 rounded-xl bg-[#0b1120] border border-gray-700 text-gray-300 hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_15px_#22d3ee30] hover:-translate-y-1 transition-all duration-300"
                >
                  <FaLinkedin className="text-xl" />
                  <span>LinkedIn</span>
                </a>

              </div>

            </div>

          </div>

          <div className="relative flex items-center justify-center min-h-[300px] md:min-h-full animate-[slideRight_1.2s_ease-out]">

            <div className="absolute w-64 h-64 bg-cyan-400/10 rounded-full blur-[80px] animate-pulse" />

            <div className="relative z-10 text-center p-8 md:p-12">

              <div className="text-6xl md:text-7xl font-bold text-cyan-400 mb-5 animate-[floating_3s_ease-in-out_infinite]">
                {"</>"}
              </div>

              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Let's Build Something
              </h2>

              <p className="text-gray-400 leading-relaxed max-w-sm mx-auto">
                Passionate about Java, Spring Boot, PostgreSQL, and modern
                web development. Always ready to learn, build, and improve.
              </p>

              <a
                href="mailto:cbro1799@gmail.com"
                className="inline-block mt-8 px-7 py-3 rounded-full bg-[#465697] text-white font-semibold hover:scale-105 hover:shadow-[0_0_20px_#465697] transition-all duration-300"
              >
                Get In Touch
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contactme;
