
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

export default function AnalisysSection(){
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data } = useApproval();
  const searchParams = useSearchParams();
  const id = Number(searchParams?.get("id"));
  const selectedRequest = data.find((item) => item.id === id);

  async function handleConfirm() {

  const body = {
    aproveitamentoId: id,
    disciplinasAproveitadas: selected.map((analiseId) => ({
      analiseId
    }))
  };

  const response = await fetch(
    "http://omega.ceuma.edu.br:8080/aprovia/api/aproveitamento/aprovadas",
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    } 
  );

  if (!response.ok) {
    console.error("Erro:", await response.text());
  }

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
          solicitacao: new Date(selectedRequest?.dataSolicitacao ?? "Data da solicitação"),
          conferencia: new Date(selectedRequest?.dataAnalise ?? "Data da análise"),
        }}
/>
      </div>
    );
}

