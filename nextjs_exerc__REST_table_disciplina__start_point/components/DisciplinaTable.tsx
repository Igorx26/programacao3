import { Disciplina } from "@/types/disciplina";

export interface DisciplinaTableProps {
  disciplinas: Disciplina[];
}

export default function DisciplinaTable({ disciplinas }: DisciplinaTableProps) {
  return (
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
  );
}
