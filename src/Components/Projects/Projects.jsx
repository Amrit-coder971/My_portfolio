
import React from "react";
import ProjectCard from "./ProjectCard";

import bannerImg1 from "../../assets/Portrait.png";
import bannerImg2 from "../../assets/SAMS.png";

const Projects = () => {
  return (
    <section
      id="Projects"
      className="relative py-16 md:py-24 px-6 md:px-16 text-white overflow-hidden bg-transparent"
    >

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] top-0 left-0 animate-[glowMove_8s_ease-in-out_infinite]" />

        <div className="absolute w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] bottom-0 right-0 animate-[glowMove_10s_ease-in-out_infinite]" />

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

      </div>

      <div className="relative z-10">

        <h1 className="text-3xl md:text-4xl font-bold text-center animate-[fadeUp_1s_ease-out]">
          My <span className="text-cyan-400">Projects</span>
        </h1>

        <p className="text-gray-400 text-center mt-4">
          Some of the projects I have designed and developed.
        </p>

        <div className="flex flex-col items-center mt-8">

          <ProjectCard
            image={bannerImg1}
            title="Personal Portfolio Website"
            main="My personal portfolio website built with React and Tailwind CSS. It showcases my skills, projects, and experience through a responsive design and modern user interface."
            demo="https://ashikrana.com.np/"
            source="https://github.com/Amrit-coder971/Test"
          />

          <ProjectCard
            image={bannerImg2}
            title="Student Attendance Management System"
            main="A Student Attendance Management System developed as my fourth-semester BCA project. It focuses on managing student records and attendance using Java, Spring Boot, and PostgreSQL."
            source="https://github.com/Amrit-coder971/Student-Attendance-Management-System"
          />

        </div>

      </div>
    </section>
  );
};

export default Projects;
