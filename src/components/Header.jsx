import { useState } from "react";
import logo from "../assets/logo.jpg";
import videoPoster from "../assets/video1.jpg"; 
import videoSrc from "../assets/video1.mp4";

export default function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const handleClick = () => {
    setIsVideoOpen(!isVideoOpen);
  };

  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center text-center">
      {/* Vidéo en arrière-plan */}
      <video
        src={videoSrc}
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black bg-opacity-50 rounded-xl"></div>

      {/* Contenu */}
      <div className="relative z-10 max-w-3xl p-6 rounded-xl bg-white bg-opacity-20 backdrop-blur-sm">
        {/* Logo plus petit */}
        <img src={logo} alt="Logo ER Bénin" className="w-32 mx-auto mb-4 rounded-lg"/>

        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
          Bienvenue sur ER Bénin
        </h2>
        <p className="mb-6 text-lg md:text-xl text-white">
          Au cœur des défis sociaux, économiques et politiques, ER Bénin s’engage à contribuer activement au progrès et à l’innovation.
        </p>
        <button
          onClick={() => document.getElementById("mission").scrollIntoView({ behavior: "smooth" })}
          className="bg-blue-400 text-white py-2 px-6 rounded-lg hover:bg-blue-500 transition"
        >
          Notre mission
        </button>
      </div>
    </section>
  );
}