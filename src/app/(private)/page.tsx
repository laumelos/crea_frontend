import { api } from "@/infra/http/api";
import DashboardPage from "@/pages/DashboardSection";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  let data = {
    PENDENTE: 0,
    CONCLUIDO: 0,
    EM_ATRASO: 0,
  };
  let error: string | null = null;

  try {
    const result = await fetch(
      "http://omega.ceuma.edu.br:8080/aprovia/api/aproveitamento/contagem-status", 
      {
        headers: {
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJhcHJvdmlhLWFwaSIsInN1YiI6IjAwNDAwMiIsImNoYXBhIjoiMDA0MDAyIiwiY29kQ29saWdhZGEiOiIyIiwiZXhwIjoxNzY2NTM1MjkxfQ.HOTLG2BcimBCgGA9bj9QGsEM9NSosID95tLPpcq3N94`
        }
      }
    );

    if (result.ok) {
      data = await result.json();
    } else {
      error = "Erro ao carregar os dados. Verifique sua autenticação.";
    }
  } catch (err) {
    console.log(err)
    console.error("Erro no Dashboard:", err);
    error = "Erro ao carregar os dados. Tente recarregar a página.";
  }

  return <DashboardPage {...data} error={error} />;
}