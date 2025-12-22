
"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import { useSearchParams } from "next/navigation";
import {AnalisysTable} from "@/components/tables/AnalisysTable";
import { Button } from "@/components/ui/Button";
import { useState, Suspense } from "react";
import { PiCaretLeft } from "react-icons/pi";
import ResultModal from "@/components/shared/ResultModal";
import { useApprovalPage } from "@/context/ApprovalPageContext";
import { useApproval } from "@/context/ApprovalContext";
import { api } from "@/infra/http/api";

export default function AnalisysSection(){
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data } = useApproval();
  const searchParams = useSearchParams();
  const id = Number(searchParams?.get("id"));
  const selectedRequest = data.find((item) => item.id === id);

  function getTodayBR() {
    const today = new Date();

    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();

    return `${day}/${month}/${year}`;
  }


  function formatISOToBR(dateString?: string) {
  if (!dateString) return "-";

  const [year, month, day] = dateString.split("-");
  return `${day}/${month}/${year}`;
}


  async function handleConfirm() {

  const body = {
    aproveitamentoId: id,
    disciplinasAproveitadas: selected.map((analiseId) => ({
      analiseId
    }))
  };

  const response = await api.put(
    "http://omega.ceuma.edu.br:8080/aprovia/api/aproveitamento/aprovadas",
    
     body
    
  );

  setIsModalOpen(true);

  }
    return (
        <div className="space-y-12 w-full pb-6">
          <div className="flex flex-col gap-0 mb-0">
            <div className="flex justify-between items-center">
              <span>

                <a href="/aproveitamentos" className="flex gap-2"><PiCaretLeft size={18} className="text-primary-300"/>Voltar</a>
                </span>
{/*                 <Button className="w-auto!" type="secondary" label="Baixar histórico" icon buttonIcon="download"></Button>
 */}            </div>
            <PageHeader
            title={selectedRequest?.nomeAluno ?? "Solicitação"}
            description={selectedRequest?.cursoDestino ?? "Curso não informado"}
            subtitle={`${selectedRequest?.analises.length ?? 0} disciplinas analisadas`}/>
        </div>
        <div className="w-full flex flex-col gap-4 items-start landscape:items-end">
            <Suspense fallback={<div>Carregando tabela...</div>}>
                <AnalisysTable  onCountChange={setCount} onSelectionChange={setSelected} />
            </Suspense>
            {
            <Button label="Confirmar aproveitamento" onClick={handleConfirm}></Button>}
        </div>

        <ResultModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        type="success"
        hasInfoTable
        infoData={{
          nome: selectedRequest?.nomeAluno ?? "Solicitação",
          curso: selectedRequest?.cursoDestino ?? "Curso não informado",
          disciplinas: selected?.length ?? 0,
          solicitacao: formatISOToBR(selectedRequest?.dataSolicitacao ?? "Data da solicitação"),
          conferencia: getTodayBR(),
        }}
/>
      </div>
    );
}

