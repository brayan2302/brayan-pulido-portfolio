import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--background)] text-[var(--foreground)]">
      <div className="max-w-md w-full rounded-2xl p-8 glass-card border border-[#C5C5F5] dark:border-[#6F6FE5]/30 text-center space-y-6">
        <span className="inline-block text-6xl font-extrabold bg-gradient-to-r from-[#4343D7] to-[#23239F] bg-clip-text text-transparent">
          404
        </span>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0E0E55] dark:text-[#F0F0FC]">
            Página no encontrada
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            La página a la que intentas acceder no existe o fue movida.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#4343D7] hover:bg-[#23239F] hover:-translate-y-0.5 shadow-lg shadow-[#4343D7]/25 transition-all cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Volver al inicio</span>
        </Link>
      </div>
    </div>
  );
}
