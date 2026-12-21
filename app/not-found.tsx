import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[80svh] flex-col items-start justify-center gap-6">
      <h1 className="display h2">Página não encontrada.</h1>
      <p className="text-muted">O endereço que procura não existe ou mudou de lugar.</p>
      <Link className="btn btn-primary" href="/">
        Voltar ao início
      </Link>
    </div>
  );
}
