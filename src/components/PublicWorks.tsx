import Image from "next/image";

export function PublicWorks() {
  return (
    <section
      id="publicas"
      className="relative overflow-hidden bg-komar-white py-20 md:py-28"
    >
      <div className="absolute inset-y-0 right-0 hidden w-[46%] lg:block">
        <Image
          src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1600&q=80"
          alt="Ambiente escolar após reforma"
          fill
          className="object-cover"
          sizes="46vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.7) 18%, transparent 45%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="max-w-xl">
          <p className="font-display text-sm font-bold tracking-[0.3em] text-komar-red">
            OBRAS PÚBLICAS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-komar-ink sm:text-4xl md:text-5xl">
            Escolas estaduais e projetos de impacto.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-komar-silver sm:text-lg">
            Experiência em obras públicas para instituições de ensino —
            cronograma sério, execução organizada e entrega que a comunidade
            sente.
          </p>

          <ul className="mt-8 space-y-3 sm:mt-10 sm:space-y-4">
            {[
              "Reformas e adequações em escolas estaduais",
              "Manutenção predial e infraestrutura",
              "Acabamentos para ambientes de alto fluxo",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-komar-ink">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-komar-red" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-10 aspect-[16/10] overflow-hidden lg:hidden">
          <Image
            src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80"
            alt="Ambiente escolar após reforma"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </div>
    </section>
  );
}
