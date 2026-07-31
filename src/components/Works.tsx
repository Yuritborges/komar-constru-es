const works = [
  {
    title: "Reforma residencial completa",
    tag: "Reforma",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    tall: true,
  },
  {
    title: "Acabamento em porcelanato",
    tag: "Pisos",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    tall: false,
  },
  {
    title: "Fachada e estrutura",
    tag: "Construção",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    tall: false,
  },
  {
    title: "Área molhada renovada",
    tag: "Hidráulica",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80",
    tall: false,
  },
  {
    title: "Ambiente comercial",
    tag: "Reforma",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    tall: false,
  },
  {
    title: "Obra em andamento",
    tag: "Alvenaria",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80",
    tall: true,
  },
];

export function Works() {
  return (
    <section id="obras" className="relative bg-komar-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-bold tracking-[0.3em] text-komar-red">
            MOSTRUÁRIO
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-komar-ink sm:text-4xl md:text-5xl">
            Obras que viram conteúdo.
          </h2>
          <p className="mt-4 text-base text-komar-silver sm:text-lg">
            Espaço pensado para as fotos e vídeos que a Komar já publica — cada
            obra com a mesma força visual da marca.
          </p>
        </div>

        <div className="mt-12 columns-1 gap-4 sm:mt-14 sm:columns-2 lg:columns-3">
          {works.map((work) => (
            <article
              key={work.title}
              className="group relative mb-4 break-inside-avoid overflow-hidden"
            >
              <div
                className={`relative w-full overflow-hidden ${
                  work.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.image}
                  alt={work.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-komar-ink/80 via-komar-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="text-[0.65rem] font-bold tracking-[0.22em] text-komar-red-bright">
                    {work.tag}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl">
                    {work.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
