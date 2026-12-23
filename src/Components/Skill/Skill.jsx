
import React from "react";

const Skill = () => {
  const frontend = [
    ["https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white", "HTML"],
    ["https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white", "CSS"],
  ];

  const backend = [
    ["https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white", "Java"],
    ["https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white", "Spring Boot"],
  ];

  const database = [
    ["https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white", "PostgreSQL"],
    ["https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white", "MySQL"],
  ];

  const tools = [
    ["https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white", "Git"],
    ["https://img.shields.io/badge/IntelliJ_IDEA-000000?style=for-the-badge&logo=intellijidea&logoColor=white", "IntelliJ IDEA"],
  ];

  const SkillCard = ({ title, skills }) => (
    <div className="w-full ">
      <h2 className="text-2xl font-bold text-cyan-400 mb-7">
        {title}
      </h2>

      <div className="flex flex-wrap gap-5">
        {skills.map(([src, name]) => (
          <img
            key={name}
            src={src}
            alt={name}
            className="h-10 md:h-12 transition-transform duration-300 hover:scale-110"
          />
        ))}
      </div>
    </div>
  );

  return (
    <section
      id="Skills"
      className="w-full min-h-screen bg-[#0d1013] text-white px-6 md:px-12 lg:px-20 py-24 flex items-center"
    >
      <div className="w-full max-w-[1600px] mx-auto">

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold">
            My <span className="text-cyan-400">Skills</span>
          </h1>

          <p className="text-gray-400 text-base md:text-lg mt-5">
            Technologies and tools I use to build modern applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          <SkillCard title="Frontend" skills={frontend} />

          <SkillCard title="Backend" skills={backend} />

          <SkillCard title="Database" skills={database} />

          <SkillCard title="Tools" skills={tools} />

        </div>

      </div>
    </section>
  );
};

export default Skill;
