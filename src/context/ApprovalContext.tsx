"use client";

import { api } from "@/infra/http/api";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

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
        const response = await api.get<Solicitacao[]>("http://omega.ceuma.edu.br:8080/aprovia/api/aproveitamento");
        console.log(response.data);
        const result = await response.data
        setData(result);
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
