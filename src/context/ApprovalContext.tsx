"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface Analise {
  id: number;
  disciplineOrigem: string;
  disciplinaEuro: string;
  ementaOrigem: string;
  ementaEuro: string;
  chOrigem: string;
  chEuro: string;
  percentualCompativelEmenta: string;
  percentualCompativelCh: string;
  status: string;
  justificativa: string;               
  nota: string;
  frequencia: string;
}

interface Solicitacao {
  id: number;
  nomeAluno: string;
  cursoDestino: string;
  dataSolicitacao: string;
  dataAnalise: string;
  status: string;
  analises: Analise[];
}

interface AprovacoesContextType {
  data: Solicitacao[];
  loading: boolean;
  error: string | null;
}

const AprovacoesContext = createContext<AprovacoesContextType | undefined>(undefined);

export function ApprovalProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Solicitacao[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        //const response = await fetch("/mockData.json"); //http://10.220.12.62:8080/aprovia/api/aproveitamento
          const response = await fetch("http://10.220.2.138:8080/aprovia/api/aproveitamento"); //http://10.220.12.62:8080/aprovia/api/aproveitamento

        const result = await response.json();

        setData(result);
        console.log(result);
      } catch {
        setError("Erro ao carregar solicitações");
      } finally {
        setLoading(false);
      }
    }
      fetchData();
  }, []);

  return (
    <AprovacoesContext.Provider value={{ data, loading, error }}>
      {children}
    </AprovacoesContext.Provider>
  );
}

export function useApproval() {
  const context = useContext(AprovacoesContext);
  if (!context) {
    throw new Error("useAprovacoes deve ser usado dentro de AprovacoesProvider");
  }
  return context;
}
