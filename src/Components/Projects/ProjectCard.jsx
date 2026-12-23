
import React from "react";

const ProjectCard = ({ title, main, image, demo, source }) => {
  return (
    <div className="group w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12 py-8 md:py-12 border-b border-gray-700/50 animate-[fadeUp_1s_ease-out]">

      <div className="flex flex-col gap-5">
        <div className="overflow-hidden rounded-2xl">
          <img
            className="w-full h-56 md:h-72 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
            src={image}
            alt={title}
          />
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
          {title}
        </h2>
      </div>

      <div className="flex flex-col justify-center">

        <h3 className="text-xl font-semibold text-cyan-400 mb-4">
          Description
        </h3>

        <p className="text-gray-300 text-base md:text-lg leading-relaxed">
          {main}
        </p>

        <div className="flex flex-wrap gap-4 mt-8">

          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-cyan-500 text-[#0b1120] font-semibold px-6 py-3 rounded-lg hover:bg-cyan-400 hover:scale-105 transition-all duration-300"
            >
              <span>Live Demo</span>
              <span>↗</span>
            </a>
          )}

          {source && (
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-cyan-400 text-cyan-400 font-semibold px-6 py-3 rounded-lg hover:bg-cyan-400 hover:text-[#0b1120] hover:scale-105 transition-all duration-300"
            >
              <span>Source Code</span>
              <span>↗</span>
            </a>
          )}

        </div>
      </div>

    </div>
  );
};

export default ProjectCard;
