import { useState } from "react";
import logo from "../assets/logo.jpg"; 
import videoSrc from "../assets/video1.mp4"; 

export default function Hero() {
  return (
    <section className="relative py-16 flex justify-center">
      <div className="bg-blue-500 rounded-3xl shadow-2xl flex flex-col md:flex-row items-center p-8 max-w-5xl relative overflow-hidden">
        
        {/* Logo et texte */}
        <div className="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left space-y-4 z-10">
          <img src={logo} alt="Logo ER Bénin" className="w-32 mb-4 rounded-lg" />
          <h2 className="text-3xl md:text-5xl font-bold text-white">Bienvenue sur ER Bénin</h2>
          <p className="text-white text-lg md:text-xl">
            Au cœur des défis sociaux, économiques et politiques, ER Bénin s’engage à contribuer activement au progrès et à l’innovation.
          </p>
           <button onClick={() =>
              document.getElementById("mission").scrollIntoView({ behavior: "smooth" })
            }
            className="bg-[#1da1f2] text-white px-8 py-3 rounded-full hover:bg-[#0d8ddb] transition-colors duration-300">
            Notre mission
          </button>
        </div>

        {/* Vidéo dans div rond */}
        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg border-2 border-blue-400">
            <video src={videoSrc} autoPlay muted loop controls className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}