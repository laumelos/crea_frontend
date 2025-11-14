"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import InfoCard from "@/components/ui/infoCard";
import { Clock, CircleAlert, CircleCheck } from "lucide-react";

interface DashboardPageProps {
  PENDENTE: number;
  CONCLUIDO: number;
  EM_ATRASO: number;
  error?: string | null;
}

export default function DashboardPage({ CONCLUIDO, EM_ATRASO, PENDENTE, error }: DashboardPageProps) {

  return (
    <div className="flex flex-col gap-4 sm:gap-6 md:gap-8">
      <PageHeader
        title="Início"
        description="Aqui você acompanha o andamento dos aproveitamentos e visualiza indicadores gerais de desempenho."
      />

      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        <InfoCard
          title="Aproveitamentos pendentes"
          value={PENDENTE}
          icon={<Clock className="h-5 w-5" />}
          iconVariant="warning"
          href="/aproveitamentos"
        />

        <InfoCard
          title="Aproveitamentos concluídos"
          value={CONCLUIDO}
          icon={<CircleCheck className="h-5 w-5" />}
          iconVariant="success"
          href="/historicoDeAproveitamentos"
        />

        <InfoCard
          title="Aproveitamentos em atraso"
          value={EM_ATRASO}
          icon={<CircleAlert className="h-5 w-5" />}
          iconVariant="danger"
          href="/aproveitamentos"
        />
      </div>

      {error && (
        <p className="text-sm text-red-600 mt-4">
          {error}
        </p>
      )}
    </div>
  );
}