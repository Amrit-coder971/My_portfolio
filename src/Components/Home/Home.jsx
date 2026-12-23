
import React from "react";
import avatarImg from "../../assets/pofile.png";

const Home = () => {
  return (
    <section
      id="home"
      className="relative text-white w-full min-h-[calc(100vh-80px)] flex items-center justify-center px-6 md:px-16 lg:px-20 overflow-hidden bg-[#111827]"
    >

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute w-[350px] h-[350px] bg-blue-600/20 rounded-full blur-[100px] -top-20 -left-20 animate-[float_8s_ease-in-out_infinite]" />

        <div className="absolute w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[120px] bottom-0 right-0 animate-[float_10s_ease-in-out_infinite]" />

        <div className="absolute w-[250px] h-[250px] bg-cyan-500/10 rounded-full blur-[100px] top-1/2 left-1/2 animate-pulse" />

        <div className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "50px 50px"
          }}
        />

      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col-reverse md:flex-row items-center justify-between gap-10">

        <div className="w-full md:w-3/5 animate-[slideLeft_1s_ease-out]">

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight">
            <span className="text-[#6685ff] animate-pulse">
              Ashik Rana
            </span>
          </h1>

          <p className="mt-3 text-base md:text-2xl tracking-tight animate-[fadeIn_1.5s_ease-out]">
            Spring Boot | PostgreSQL
          </p>

          <div className="flex flex-wrap gap-4 mt-7 animate-[fadeIn_2s_ease-out]">

            <a href="#Contact">
              <button className="text-white py-2 px-6 text-base md:text-lg font-semibold rounded-full bg-[#465697] hover:opacity-85 hover:scale-110 hover:shadow-[0_0_20px_#465697] transition-all duration-300">
                Contact Me
              </button>
            </a>

            <a href="#Projects">
              <button className="text-white py-2 px-6 text-base md:text-lg font-semibold rounded-full border-2 border-[#6685ff] hover:bg-[#465697] hover:scale-110 hover:shadow-[0_0_20px_#465697] transition-all duration-300">
                View Projects
              </button>
            </a>

          </div>
        </div>

        <div className="flex justify-center md:justify-end w-full md:w-2/5 animate-[slideRight_1.2s_ease-out]">

          <div className="animate-[floating_3s_ease-in-out_infinite]">

            <img
              src={avatarImg}
              alt="Ashik Rana Profile"
              className="w-[240px] h-[240px] md:w-[340px] md:h-[340px] lg:w-[380px] lg:h-[380px] object-cover rounded-full border-4 border-[#6685ff] shadow-[0_0_30px_#465697] hover:scale-105 transition-all duration-500"
            />

          </div>
        </div>

      </div>
    </section>
  );
};

export default Home;

