const WHATSAPP = "https://wa.me/5511985702178";
const PHONE_DISPLAY = "11 98570-2178";

export function Contact() {
  return (
    <section id="contato" className="relative bg-komar-mist py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(225,29,46,0.08), transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 md:px-8">
        <p className="font-display text-sm font-bold tracking-[0.3em] text-komar-red">
          CONTATO
        </p>
        <h2 className="mx-auto mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-komar-ink sm:text-5xl md:text-6xl">
          Pronto pra próxima obra?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base text-komar-silver sm:text-lg">
          Orçamento rápido pelo WhatsApp. Conte o que precisa — construção,
          reforma ou manutenção.
        </p>

        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-8 w-full max-w-md sm:mt-10 sm:w-auto"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
            aria-hidden="true"
          >
            <path d="M20.5 3.5A11 11 0 004.1 17.7L3 21l3.4-1A11 11 0 0020.5 3.5zM12 20a9 9 0 01-4.6-1.3l-.3-.2-2.7.7.7-2.6-.2-.3A9 9 0 1112 20zm5-6.6c-.3-.1-1.6-.8-1.8-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.6.1-1.6-.8-2.7-1.5-3.7-3.3-.1-.2 0-.4.1-.5l.5-.6c.1-.1.2-.3.3-.4.1-.2 0-.3 0-.4-.1-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3c.1.2 1.6 2.5 3.9 3.4 1.4.6 1.9.6 2.6.5.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1 0-.1-.2-.2-.5-.3z" />
          </svg>
          {PHONE_DISPLAY}
        </a>
      </div>
    </section>
  );
}
