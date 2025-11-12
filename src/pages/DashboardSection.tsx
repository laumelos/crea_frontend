"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import  InfoCard  from "@/components/ui/infoCard";
import { Clock, CircleCheck, CircleAlert } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4 sm:gap-6 md:gap-8">
      <PageHeader
        title="Início"
        description="Aqui você acompanha o andamento dos aproveitamentos e visualiza indicadores gerais de desempenho."
      />

      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        <InfoCard
          title="Aproveitamentos pendentes"
          value={8}
          icon={<Clock className="h-5 w-5" />}
          iconVariant="warning"
          href="/aproveitamentos"
        />

        <InfoCard
          title="Aproveitamentos concluídos"
          value={24}
          icon={<CircleCheck className="h-5 w-5" />}
          iconVariant="success"
          href="/historicoDeAproveitamentos"
        />

        <InfoCard
          title="Aproveitamentos em atraso"
          value={3}
          icon={<CircleAlert className="h-5 w-5" />}
          iconVariant="danger"
          href="/aproveitamentos"
        />
      </div>
    </div>
  );
}