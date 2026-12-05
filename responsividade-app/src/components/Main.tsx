export default function Main() {
  const regioes = [
    {
      nome: "Norte",
      descricao: "Maior região em extensão territorial, abriga a Floresta Amazônica e a maior bacia hidrográfica do mundo.",
      estados: 7,
      clima: "Equatorial",
      destaque: "Floresta Amazônica",
      tagColor: "bg-emerald-100 text-emerald-800",
    },
    {
      nome: "Nordeste",
      descricao: "Famoso por seu litoral exuberante, rica herança cultural, culinária marcante e festas tradicionais.",
      estados: 9,
      clima: "Semiárido / Tropical",
      destaque: "Praias e Lençóis Maranhenses",
      tagColor: "bg-amber-100 text-amber-800",
    },
    {
      nome: "Centro-Oeste",
      descricao: "Coração do país, abriga a capital Brasília, o ecossistema único do Pantanal e forte agronegócio.",
      estados: 3, // + DF
      clima: "Tropical Continental",
      destaque: "Pantanal e Chapada dos Veadeiros",
      tagColor: "bg-yellow-100 text-yellow-800",
    },
    {
      nome: "Sudeste",
      descricao: "Grande polo econômico e financeiro do país, com alta densidade demográfica e forte patrimônio histórico.",
      estados: 4,
      clima: "Tropical de Altitude",
      destaque: "Cristo Redentor e Ouro Preto",
      tagColor: "bg-blue-100 text-blue-800",
    },
    {
      nome: "Sul",
      descricao: "Reconhecido por suas temperaturas amenas, forte colonização europeia, serras e serras gaúchas/catarinenses.",
      estados: 3,
      clima: "Subtropical",
      destaque: "Cataratas do Iguaçu e Serras",
      tagColor: "bg-indigo-100 text-indigo-800",
    },
  ];

  return (
    <main className="flex-1 bg-white rounded-lg shadow-sm p-4 md:p-6">
      {/* Cabeçalho do conteúdo principal */}
      <section className="mb-6 border-b border-gray-100 pb-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800">
          Regiões do Brasil
        </h1>
        <p className="text-gray-500 mt-1 text-sm md:text-base">
          Conheça a diversidade cultural, geográfica e natural de cada uma das 5 macrorregiões brasileiras.
        </p>
      </section>

      {/* Grid responsivo de Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {regioes.map((regiao) => (
          <article
            key={regiao.nome}
            className="flex flex-col justify-between border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow bg-gray-50/50"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${regiao.tagColor}`}>
                  {regiao.nome}
                </span>
                <span className="text-xs text-gray-400">
                  {regiao.estados} {regiao.nome === "Centro-Oeste" ? "estados + DF" : "estados"}
                </span>
              </div>

              <h2 className="text-xl font-bold text-gray-800 mb-2">
                Região {regiao.nome}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {regiao.descricao}
              </p>
            </div>

            <div className="border-t border-gray-200/80 pt-3 mt-2 text-xs text-gray-500 space-y-1">
              <div>
                <strong className="text-gray-700">Clima:</strong> {regiao.clima}
              </div>
              <div>
                <strong className="text-gray-700">Destaque:</strong> {regiao.destaque}
              </div>
              <button
                type="button"
                className="mt-4 w-full cursor-pointer rounded-lg bg-gray-800 hover:bg-gray-700 text-white py-2 text-sm font-medium transition-colors"
              >
                Explorar região
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
