
import React from "react";
import AboutImg from "../../assets/7358653-removebg-preview.png";

const About = () => {
  return (
    <section
      id="About"
      className="relative w-full min-h-screen bg-[#0b1120] text-white px-6 md:px-12 lg:px-20 py-16 overflow-hidden"
    >

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] top-10 -left-20 animate-[glowMove_8s_ease-in-out_infinite]" />

        <div className="absolute w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] bottom-10 right-0 animate-[glowMove_10s_ease-in-out_infinite]" />

        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "50px 50px"
          }}
        />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        <div className="flex items-center justify-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-12 animate-[fadeUp_1s_ease-out]">
            About <span className="text-cyan-400">Me</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          <div className="flex justify-center animate-[slideLeft_1s_ease-out]">

            <div className="relative group w-full max-w-[550px]">

              <div className="absolute -inset-1 bg-cyan-400/20 blur-xl rounded-3xl animate-pulse" />

              <img
                src={AboutImg}
                alt="About me"
                className="relative w-full h-[350px] md:h-[450px] object-contain rounded-2xl border border-white/10 shadow-2xl transition duration-500 group-hover:scale-[1.02]"
              />

            </div>
          </div>

          <div className="space-y-7 animate-[slideRight_1.2s_ease-out]">

            <p className="text-gray-300 text-sm md:text-lg leading-relaxed">
              I'm an IT student passionate about building modern and efficient
              web applications. I work with Java, Spring Boot, React, and
              PostgreSQL, focusing on developing responsive interfaces and
              reliable backend solutions. I enjoy learning new technologies,
              solving problems, and turning ideas into real-world projects.
            </p>

            <div className="flex flex-wrap gap-3">

              {["Java", "Spring Boot", "PostgreSQL", "React", "HTML", "CSS"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-cyan-300 text-sm hover:bg-cyan-400/20 hover:scale-105 transition-all duration-300"
                >
                  {skill}
                </span>
              ))}

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
