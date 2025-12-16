import DashboardPage from "@/pages/DashboardSection";

export default async function Dashboard() {
  let data = {
    PENDENTE: 0,
    CONCLUIDO: 0,
    EM_ATRASO: 0,
  };
  let error: string | null = null;

  try {
    const result = await fetch("http://oxygenia-frontend-analise-aprov-estudos:8080/aprovia/api/aproveitamento/contagem-status");
    const response = await result.json();
    data = response;
  } catch (err) {
    error = "Erro ao carregar os dados. Tente recarregar a página.";
  }

  return (
    <DashboardPage {...data} error={error} />
  );
}
