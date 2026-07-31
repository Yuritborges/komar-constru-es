const services = [
  {
    title: "Construções",
    description: "Obra nova do zero, com planejamento e acabamento.",
    icon: (
      <path
        d="M4 20h16M6 20V10l6-4 6 4v10M10 20v-4h4v4"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    ),
  },
  {
    title: "Reformas",
    description: "Residencial e comercial — transformação completa.",
    icon: (
      <path
        d="M5 18l7-12 2 3.5L19 6l-3 12H5zM9 18v2h6"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    ),
  },
  {
    title: "Manutenções",
    description: "Corretiva e preventiva com resposta ágil.",
    icon: (
      <path
        d="M14.5 5.5a4 4 0 01-5.6 5.6L4 16l4 4 4.9-4.9a4 4 0 015.6-5.6L16 12l-2.5-2.5 1-4z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    ),
  },
  {
    title: "Elétricas",
    description: "Instalações, quadros e adequações seguras.",
    icon: (
      <path
        d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    ),
  },
  {
    title: "Hidráulicas",
    description: "Água, esgoto e reparos sem dor de cabeça.",
    icon: (
      <path
        d="M12 3c0 0-5 6-5 10a5 5 0 0010 0c0-4-5-10-5-10z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    ),
  },
  {
    title: "Pinturas",
    description: "Acabamento impecável em paredes e fachadas.",
    icon: (
      <path
        d="M5 16h8l2-6H7l-2 6zm10-6V6h4v4M7 16v4h4"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    ),
  },
  {
    title: "Telhados",
    description: "Coberturas, calhas e impermeabilização.",
    icon: (
      <path
        d="M3 14l9-8 9 8M6 12v7h12v-7"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    ),
  },
  {
    title: "Alvenaria",
    description: "Estrutura, muros e levantamentos precisos.",
    icon: (
      <path
        d="M3 8h18M3 13h18M3 18h18M8 8v5m8-5v5M5 13v5m14-5v5"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    ),
  },
  {
    title: "Pisos e porcelanatos",
    description: "Assentamento alinhado e acabamento fino.",
    icon: (
      <path
        d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    ),
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative bg-komar-white py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #e11d2e 50%, transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-bold tracking-[0.3em] text-komar-red">
            O QUE FAZEMOS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-komar-ink sm:text-4xl md:text-5xl">
            Serviços com identidade de obra.
          </h2>
          <p className="mt-4 text-base text-komar-silver sm:text-lg">
            Do estrutural ao acabamento — a Komar cobre a obra inteira, com o
            mesmo padrão visual que você vê na marca e nas redes.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.title}
              className="group border-t border-black/10 pt-5 transition-colors hover:border-komar-red"
            >
              <div className="flex items-start gap-4">
                <svg
                  viewBox="0 0 24 24"
                  className="mt-0.5 h-7 w-7 shrink-0 text-komar-red transition-transform duration-500 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  {service.icon}
                </svg>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-wide text-komar-ink sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-komar-silver">
                    {service.description}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
