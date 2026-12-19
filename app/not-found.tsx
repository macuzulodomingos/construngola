import type { Metadata } from "next";
import Link from "next/link";
import { Brand } from "@/components/Brand";

export const metadata: Metadata = { title: "Página não encontrada · Constungola" };

export default function NotFound() {
  return (
    <main className="wrap flex min-h-svh flex-col items-start justify-center gap-6">
      <Brand href="/" />
      <h1 className="display h2">Página não encontrada.</h1>
      <p className="text-muted">O endereço que procura não existe ou mudou de lugar.</p>
      <Link className="btn btn-primary" href="/">
        Voltar ao início
      </Link>
    </main>
  );
}
