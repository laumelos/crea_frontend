// ---------------- STATUS ----------------

export type StatusSolicitacao = "pendente" | "atrasado" | "concluido";

export type StatusAnalise =
  | "aproveitavel"
  | "inconclusivo"
  | "naoAproveitavel";

// ---------------- MODELOS ----------------

export interface Analise {
  id: number;
  disciplineOrigem: string;
  disciplinaEuro: string;
  ementaOrigem: string;
  ementaEuro: string;
  chOrigem: string;
  chEuro: string;
  percentualCompativelEmenta: number;
  percentualCompativelCh: number;
  status: string;
  justificativa: string;
  nota: string;
  frequencia: string;
}

export interface Solicitacao {
  id: number;
  nomeAluno: string;
  cursoDestino: string;
  dataSolicitacao: string;
  dataAnalise: string;
  status: string; // vem como PENDENTE / CONCLUIDO / ATRASADO da API
  analises: Analise[];
}

// ---------------- MAPPERS ----------------

export function mapStatusSolicitacao(apiStatus: string): StatusSolicitacao {
  switch (apiStatus.toUpperCase()) {
    case "PENDENTE":
      return "pendente";
    case "CONCLUIDO":
    case "CONCLUÍDO":
      return "concluido";
    case "ATRASADO":
      return "atrasado";
    default:
      return "pendente";
  }
}

export function mapStatusAnalise(apiStatus: string): StatusAnalise {
  switch (apiStatus.toUpperCase()) {
    case "APROVEITÁVEL":
    case "APROVEITAVEL":
      return "aproveitavel";

    case "INCONCLUSIVO":
      return "inconclusivo";

    case "NÃO APROVEITÁVEL":
    case "NAO APROVEITAVEL":
    case "NAO_APROVEITAVEL":
      return "naoAproveitavel";

    default:
      return "inconclusivo";
  }
}
