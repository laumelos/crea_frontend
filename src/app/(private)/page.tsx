import { api } from "@/infra/http/api";
import DashboardPage from "@/pages/DashboardSection";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get(
    process.env.NEXT_PUBLIC_TOKEN_NAME as string
  )?.value;

  if (!token) {
    redirect("/login");
  }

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
          Authorization: `Bearer ${token}`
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