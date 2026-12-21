// import "bootstrap/dist/css/bootstrap.min.css";

"use client";

import DisciplinaTable from "@/components/DisciplinaTable";
import { fetchDisciplinas } from "@/services/api";
import { Disciplina } from "@/types/disciplina";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  async function carregarDisciplinas() {
    setError("");
    setIsLoading(true);

    try {
      const dados = await fetchDisciplinas();
      setDisciplinas(dados);
    } catch (err) {
      console.error("Falha ao buscar disciplinas:", err);
      const detalhe = err instanceof Error ? err.message : "Erro desconhecido";
      setError(`Não foi possível carregar as disciplinas (${detalhe}).`);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    carregarDisciplinas();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-2xl font-bold mb-8">Disciplinas</h1>

      {isLoading ? (
        <div className="flex flex-col items-center gap-3">
          <p>...Carregando</p>
          <Loader2 className="animate-spin" />
        </div>
      ) : error ? (
        <div className="flex flex-col items-center gap-3">
          <p className="text-red-600">{error}</p>
          <button
            type="button"
            onClick={carregarDisciplinas}
            className="rounded bg-gray-800 px-4 py-2 text-sm text-white hover:bg-gray-700"
          >
            Tentar novamente
          </button>
        </div>
      ) : disciplinas.length === 0 ? (
        <p>Nenhuma disciplina encontrada.</p>
      ) : (
        <DisciplinaTable disciplinas={disciplinas} />
      )}
    </main>
  );
}
