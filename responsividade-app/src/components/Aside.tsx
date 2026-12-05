import { useState } from "react";

export default function Aside() {
  const [openRegion, setOpenRegion] = useState<string | null>("Nordeste");

  const toggleRegion = (region: string) => {
    setOpenRegion((prev) => (prev === region ? null : region));
  };

  const regioesData = [
    {
      id: "norte",
      nome: "Norte",
      totalEstados: 7,
      estados: [
        "Acre (AC)",
        "Amapá (AP)",
        "Amazonas (AM)",
        "Pará (PA)",
        "Rondônia (RO)",
        "Roraima (RR)",
        "Tocantins (TO)",
      ],
    },
    {
      id: "nordeste",
      nome: "Nordeste",
      totalEstados: 9,
      estados: [
        "Alagoas (AL)",
        "Bahia (BA)",
        "Ceará (CE)",
        "Maranhão (MA)",
        "Paraíba (PB)",
        "Pernambuco (PE)",
        "Piauí (PI)",
        "Rio Grande do Norte (RN)",
        "Sergipe (SE)",
      ],
    },
    {
      id: "centro-oeste",
      nome: "Centro-Oeste",
      totalEstados: 4,
      estados: [
        "Distrito Federal (DF)",
        "Goiás (GO)",
        "Mato Grosso (MT)",
        "Mato Grosso do Sul (MS)",
      ],
    },
    {
      id: "sudeste",
      nome: "Sudeste",
      totalEstados: 4,
      estados: [
        "Espírito Santo (ES)",
        "Minas Gerais (MG)",
        "Rio de Janeiro (RJ)",
        "São Paulo (SP)",
      ],
    },
    {
      id: "sul",
      nome: "Sul",
      totalEstados: 3,
      estados: [
        "Paraná (PR)",
        "Rio Grande do Sul (RS)",
        "Santa Catarina (SC)",
      ],
    },
  ];

  return (
    <aside className="hidden md:flex flex-col w-full md:w-72 shrink-0 self-start rounded-xl bg-white p-4 text-gray-700 shadow-md border border-gray-100">
      {/* Título do Aside */}
      <div className="p-3 mb-2 border-b border-gray-100">
        <h5 className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
          {/* Ícone de Mapa / Localização */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 text-emerald-600"
          >
            <path
              fillRule="evenodd"
              d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
              clipRule="evenodd"
            />
          </svg>
          Regiões & Estados
        </h5>
        <p className="text-xs text-gray-500 mt-1">
          Navegue pelas 5 macrorregiões
        </p>
      </div>

      {/* Lista de Regiões com Accordion */}
      <nav className="flex flex-col gap-1.5 font-sans text-sm font-normal">
        {regioesData.map((regiao) => {
          const isOpen = openRegion === regiao.nome;

          return (
            <div key={regiao.id} className="w-full">
              <button
                type="button"
                onClick={() => toggleRegion(regiao.nome)}
                className={`flex items-center justify-between w-full p-3 rounded-lg transition-colors text-left font-medium ${
                  isOpen
                    ? "bg-gray-100 text-gray-900"
                    : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {/* Ícone de Bandeira/Ponto */}
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0"></span>
                  <span>{regiao.nome}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-gray-200 text-gray-700">
                    {regiao.totalEstados}
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </div>
              </button>

              {/* Sub-itens com os Estados da Região */}
              {isOpen && (
                <div className="flex flex-col gap-0.5 pl-6 pr-2 py-1 mt-1 border-l-2 border-emerald-100 ml-4">
                  {regiao.estados.map((estado) => (
                    <a
                      key={estado}
                      href={`#${regiao.id}`}
                      className="p-1.5 text-xs text-gray-600 rounded hover:bg-gray-100 hover:text-emerald-700 transition-colors"
                    >
                      {estado}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Resumo no rodapé do sidebar */}
      <div className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500 flex justify-between items-center px-2">
        <span>Total de unidades:</span>
        <span className="font-semibold text-gray-700">26 estados + DF</span>
      </div>
    </aside>
  );
}
