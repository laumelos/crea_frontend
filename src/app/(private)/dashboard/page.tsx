// app/dashboard/page.tsx
import DashboardPage from "@/pages/DashboardSection";
import { kyApi } from "@/infra/http/ky-api";

export default async function Dashboard() {
  let data = {
    PENDENTE: 0,
    CONCLUIDO: 0,
    EM_ATRASO: 0,
  };
  let error: string | null = null;

  try {
    const result = await kyApi.get("aproveitamento/contagem-status");

    if (result.ok) {
      data = await result.json();
    } else {
      error = "Erro ao carregar os dados. Verifique sua autenticação.";
    }
  } catch (err) {
    console.log(err);
    console.error("Erro no Dashboard:", err);
    error = "Erro ao carregar os dados. Tente recarregar a página.";
  }

  return <DashboardPage {...data} error={error} />;
}