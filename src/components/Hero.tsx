import { HeroMarquee } from "./HeroMarquee";

const WHATSAPP = "https://wa.me/5511985702178";

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-komar-mist">
      <HeroMarquee />

      <div className="relative z-10 mx-auto flex min-h-[min(100svh,720px)] max-w-7xl flex-col justify-center px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-32 md:min-h-[min(100svh,820px)] md:px-8 md:pb-24 md:pt-36">
        <div className="max-w-3xl">
          <p className="animate-fade-up font-display text-sm font-bold tracking-[0.32em] text-komar-red sm:text-base">
            KOMAR
          </p>
          <div className="mt-3 h-1 w-14 origin-left scale-x-0 bg-komar-red animate-reveal-line sm:w-20" />

          <h1 className="animate-fade-up delay-1 mt-6 font-display text-[2.35rem] font-bold leading-[1.05] tracking-tight text-komar-ink sm:text-5xl md:text-6xl lg:text-7xl">
            Construções e reformas com presença.
          </h1>

          <p className="animate-fade-up delay-2 mt-5 max-w-xl text-base leading-relaxed text-komar-silver sm:mt-6 sm:text-lg md:text-xl">
            Da obra pública na escola estadual à reforma completa — execução
            limpa, visual forte e resultado que aparece.
          </p>

          {/* CTAs only from tablet/desktop — mobile uses the menu */}
          <div className="animate-fade-up delay-3 mt-10 hidden flex-wrap gap-4 md:flex">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[1.15rem] w-[1.15rem] fill-current"
                aria-hidden="true"
              >
                <path d="M20.5 3.5A11 11 0 004.1 17.7L3 21l3.4-1A11 11 0 0020.5 3.5zM12 20a9 9 0 01-4.6-1.3l-.3-.2-2.7.7.7-2.6-.2-.3A9 9 0 1112 20zm5-6.6c-.3-.1-1.6-.8-1.8-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.6.1-1.6-.8-2.7-1.5-3.7-3.3-.1-.2 0-.4.1-.5l.5-.6c.1-.1.2-.3.3-.4.1-.2 0-.3 0-.4-.1-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3c.1.2 1.6 2.5 3.9 3.4 1.4.6 1.9.6 2.6.5.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1 0-.1-.2-.2-.5-.3z" />
              </svg>
              Falar no WhatsApp
            </a>
            <a href="#obras" className="btn-secondary">
              Ver obras
              <span aria-hidden="true" className="text-base leading-none">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
