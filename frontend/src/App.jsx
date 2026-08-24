import { useState, useEffect } from "react";

// Dicionários para traduzir termos técnicos para o usuário (Requisito 2)
const STATUS_MAP = {
  new: "Novo",
  contacted: "Contatado",
  qualified: "Qualificado",
  lost: "Perdido",
};

const SOURCE_MAP = {
  meta_ads: "Meta Ads",
  google_ads: "Google Ads",
  referral: "Indicação",
  organic: "Busca Orgânica",
};

export default function App() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Estados de Filtro e Busca
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sourceFilter, setSourceFilter] = useState("");

  // Estados do Modal de Detalhes
  const [selectedLead, setSelectedLead] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");

  // Busca inicial dos dados (Requisito 1 e 2)
  useEffect(() => {
    fetch("http://localhost:3001/leads")
      .then((res) => {
        if (!res.ok) throw new Error("Falha ao carregar os leads");
        return res.json();
      })
      .then((data) => {
        setLeads(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Lógica de filtro combinada (Requisito 3)
  const filteredLeads = leads.filter((lead) => {
    const term = search.toLowerCase();
    const matchSearch =
      lead.name.toLowerCase().includes(term) || lead.phone.includes(term);
    const matchStatus = statusFilter ? lead.status === statusFilter : true;
    const matchSource = sourceFilter ? lead.source === sourceFilter : true;

    return matchSearch && matchStatus && matchSource;
  });

  // Função para registrar contato (Requisito 5)
  const handleContact = async (id) => {
    setUpdating(true);
    setUpdateError("");

    try {
      const res = await fetch(`http://localhost:3001/leads/${id}/contact`, {
        method: "PATCH",
      });

      if (!res.ok) throw new Error("Falha ao registrar contato.");

      const updatedLead = await res.json();

      // Atualiza o estado local sem precisar recarregar a página inteira
      setLeads((prevLeads) =>
        prevLeads.map((l) => (l.id === id ? updatedLead : l)),
      );
      setSelectedLead(updatedLead); // Atualiza os dados dentro do modal aberto
    } catch (err) {
      setUpdateError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  // Tratamento de Estados da Interface (Requisito 6)
  if (loading)
    return (
      <div className="p-8 text-center text-gray-600 font-medium text-lg">
        Carregando leads...
      </div>
    );
  if (error)
    return (
      <div className="p-8 text-center text-red-500 font-medium text-lg">
        Erro: {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Mini CRM de Leads
        </h1>

        {/* Controles de Busca e Filtros */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Buscar por nome ou telefone..."
            className="border border-gray-300 p-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Todos os Status</option>
            {Object.entries(STATUS_MAP).map(([key, value]) => (
              <option key={key} value={key}>
                {value}
              </option>
            ))}
          </select>
          <select
            className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
          >
            <option value="">Todas as Origens</option>
            {Object.entries(SOURCE_MAP).map(([key, value]) => (
              <option key={key} value={key}>
                {value}
              </option>
            ))}
          </select>
        </div>

        {/* Lista/Tabela de Leads */}
        {filteredLeads.length === 0 ? (
          <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            Nenhum resultado encontrado para a busca atual.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
                  <th className="p-4 font-semibold">Nome</th>
                  <th className="p-4 font-semibold">Telefone</th>
                  <th className="p-4 font-semibold">Origem</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-center">Ação</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b border-gray-100 hover:bg-blue-50 transition-colors"
                  >
                    <td className="p-4 font-medium text-gray-800">
                      {lead.name}
                    </td>
                    <td className="p-4 text-gray-600">{lead.phone}</td>
                    <td className="p-4 text-gray-600">
                      {SOURCE_MAP[lead.source]}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full 
                        ${
                          lead.status === "new"
                            ? "bg-blue-100 text-blue-800"
                            : lead.status === "contacted"
                              ? "bg-green-100 text-green-800"
                              : lead.status === "qualified"
                                ? "bg-purple-100 text-purple-800"
                                : "bg-red-100 text-red-800"
                        }`}
                      >
                        {STATUS_MAP[lead.status]}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => setSelectedLead(lead)}
                        className="text-blue-600 hover:text-blue-800 font-medium hover:underline text-sm"
                      >
                        Ver Detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de Detalhes do Lead (Requisito 4) */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8 max-w-md w-full relative">
            <button
              onClick={() => setSelectedLead(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors text-xl font-bold"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-5 text-gray-800">
              {selectedLead.name}
            </h2>

            <div className="space-y-3 mb-8 text-gray-700 bg-gray-50 p-4 rounded-lg">
              <p>
                <strong className="text-gray-900">Email:</strong>{" "}
                {selectedLead.email}
              </p>
              <p>
                <strong className="text-gray-900">Telefone:</strong>{" "}
                {selectedLead.phone}
              </p>
              <p>
                <strong className="text-gray-900">Campanha:</strong>{" "}
                {selectedLead.campaign}
              </p>
              <p>
                <strong className="text-gray-900">Interesse:</strong>{" "}
                {selectedLead.interest}
              </p>
              <p>
                <strong className="text-gray-900">Entrada:</strong>{" "}
                {new Date(selectedLead.createdAt).toLocaleString("pt-BR")}
              </p>
              <p>
                <strong className="text-gray-900">Último Contato:</strong>{" "}
                {selectedLead.lastContactAt
                  ? new Date(selectedLead.lastContactAt).toLocaleString("pt-BR")
                  : "Nunca"}
              </p>
              <p>
                <strong className="text-gray-900">Status:</strong>{" "}
                {STATUS_MAP[selectedLead.status]}
              </p>
            </div>

            {updateError && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4 border border-red-200">
                {updateError}
              </div>
            )}

            <button
              onClick={() => handleContact(selectedLead.id)}
              disabled={selectedLead.status === "contacted" || updating}
              className={`w-full py-3 rounded-lg font-bold text-white transition-all shadow-sm ${
                selectedLead.status === "contacted"
                  ? "bg-gray-300 cursor-not-allowed text-gray-500 shadow-none"
                  : "bg-blue-600 hover:bg-blue-700 hover:shadow-md active:bg-blue-800"
              }`}
            >
              {updating
                ? "Salvando..."
                : selectedLead.status === "contacted"
                  ? "✓ Já Contatado"
                  : "Marcar como Contatado"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
