// import "bootstrap/dist/css/bootstrap.min.css";

interface Disciplina {
  id_disciplina: number;
  tx_sigla: string;
  tx_descricao: string;
  in_periodo: number;
  in_carga_horaria: number;
}

const API_URL = "http://localhost:3002/disciplina";

async function fetchDisciplinas(): Promise<Disciplina[]> {
  try {
    const response = await fetch(API_URL, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar disciplinas:", error);
    return [];
  }
}

export default async function Home() {
  const disciplinas = await fetchDisciplinas();

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-2xl font-bold mb-8">Disciplinas</h1>

      {disciplinas.length === 0 ? (
        <p>Nenhuma disciplina encontrada.</p>
      ) : (
        <table className="overflow-hidden rounded-lg shadow-md">
          <thead className="bg-gray-300">
            <tr>
              <th className="px-4 py-2">Sigla</th>
              <th className="px-4 py-2">Descrição</th>
              <th className="px-4 py-2">Período</th>
              <th className="px-4 py-2">Duração (hs)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {disciplinas.map((disciplina) => (
              <tr key={disciplina.id_disciplina} className="text-center even:bg-gray-100 hover:bg-gray-200">
                <td className=" px-4 py-2">{disciplina.tx_sigla}</td>
                <td className=" px-4 py-2">{disciplina.tx_descricao}</td>
                <td className=" px-4 py-2">{disciplina.in_periodo}º</td>
                <td className=" px-4 py-2">{disciplina.in_carga_horaria}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
