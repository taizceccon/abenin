import "./index.css";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Hero from "./components/Hero";

import news1 from "./assets/news1.jpg";
import news2 from "./assets/news2.jpg";
import news3 from "./assets/news3.jpg";

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="font-sans pt-20 bg-gray-100">
      <Header />
      <Hero />

      {/* Section Mission */}
      <section id="mission" className="py-16 flex justify-center">
        <div className="bg-blue-300 rounded-2xl shadow-2xl overflow-hidden p-8 max-w-3xl text-center">
          <h3 className="text-3xl font-bold mb-4 text-white">Notre Mission</h3>
          <p className="text-white text-lg">
            Favoriser la production indépendante d’énergies renouvelables en mobilisant l’expertise du secteur.
          </p>
        </div>
      </section>

      {/* Section À propos */}
      <section id="about" className="py-16 flex justify-center">
        <div
          className="bg-white rounded-2xl shadow-2xl p-8 max-w-3xl text-center"
          data-aos="fade-up"
        >
          <h3 className="text-3xl font-bold text-primary mb-4">À propos</h3>
          <p className="text-gray-700 text-lg">
            ER Bénin, un lien entre la société, les acteurs économiques et les décideurs. Au cœur des défis sociaux, économiques et politiques, ER Bénin s’engage à contribuer activement au progrès et à l’innovation.
          </p>
        </div>
      </section>

      {/* Section Actualités */}
      <section id="news" className="py-16 px-6">
        <h3
          className="text-3xl font-bold text-primary text-center mb-12"
          data-aos="fade-up"
        >
          Actualités
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[news1, news2, news3].map((img, i) => {
            const titles = [
              "Lancement d’un nouveau projet",
              "Événement à venir",
              "Partenariat stratégique",
            ];
            const texts = [
              "Nous sommes fiers d’annoncer le lancement de notre dernier projet innovant...",
              "Participez à notre événement annuel pour découvrir les nouveautés...",
              "Un nouveau partenariat renforce notre engagement envers la durabilité...",
            ];
            return (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <img src={img} alt={titles[i]} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h4 className="font-bold text-xl mb-2">{titles[i]}</h4>
                  <p className="text-gray-700 mb-4">{texts[i]}</p>
                  <a href="#" className="text-primary font-semibold hover:underline">
                    Lire plus →
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;