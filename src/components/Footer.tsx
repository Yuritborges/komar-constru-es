import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-black/8 bg-komar-white py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 md:px-8">
        <Logo size="footer" />
        <p className="max-w-sm text-sm text-komar-silver">
          © 2026 Komar Construções e Reformas. Mostruário
          demonstrativo.
        </p>
      </div>
    </footer>
  );
}
