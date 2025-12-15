// ---------------------------------------------
// TIPOS CENTRAIS DO SISTEMA
// ---------------------------------------------

export type StatusSolicitacao =
  | "pendente"
  | "concluido"
  | "atrasado";

export type StatusAnalise =
  | "aproveitavel"
  | "inconclusivo"
  | "naoAproveitavel";

// ---------------------------------------------
// INTERFACES
// ---------------------------------------------

export interface Analise {
  id: number;
  disciplineOrigem: string;
  disciplinaEuro: string;
  ementaOrigem: string;
  ementaEuro: string;
  chOrigem: string;
  chEuro: string;
  percentualCompativelEmenta: string | number;
  percentualCompativelCh: string | number;
  status: StatusAnalise; 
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
  status: StatusSolicitacao; 
  analises: Analise[];
}

// ---------------------------------------------
// HELPERS (ex: converter formato da API)
// ---------------------------------------------

export function mapStatusAnalise(status: string): StatusAnalise {
  switch (status.toUpperCase()) {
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


export function mapStatusSolicitacao(status: string): StatusSolicitacao {
  switch (status.toUpperCase()) {
    case "CONCLUIDO":
    case "CONCLUÍDO":
      return "concluido";

    case "ATRASADO":
     return "atrasado";
     
    case "PENDENTE":
      return "pendente";

    default:
      return "pendente"; 
  }
}
