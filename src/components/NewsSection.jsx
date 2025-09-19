const articles = [
  {
    id: 1,
    title: "Lancement d’un nouveau projet",
    excerpt: "Nous sommes fiers d’annoncer le lancement de notre dernier projet innovant...",
    image: "https://picsum.photos/600/400?random=1",
    link: "#",
  },
  {
    id: 2,
    title: "Événement à venir",
    excerpt: "Participez à notre événement annuel pour découvrir les nouveautés...",
    image: "https://picsum.photos/600/400?random=2",
    link: "#",
  },
  {
    id: 3,
    title: "Partenariat stratégique",
    excerpt: "Un nouveau partenariat renforce notre engagement envers la durabilité...",
    image: "https://picsum.photos/600/400?random=3",
    link: "#",
  },
]

export default function NewsSection() {
  return (
    <section id="news" className="bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        <h3 className="text-3xl font-bold text-primary mb-8 text-center" data-aos="fade-up">
          Actualités
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform transition hover:scale-105"
              data-aos="fade-up"
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h4 className="text-xl font-semibold mb-2 text-primary">
                  {article.title}
                </h4>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <a
                  href={article.link}
                  className="text-secondary font-semibold hover:underline"
                >
                  Lire plus →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}