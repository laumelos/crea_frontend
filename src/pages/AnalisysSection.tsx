
"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import { useSearchParams } from "next/navigation";
import {AnalisysTable} from "@/components/tables/AnalisysTable";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { PiCaretLeft } from "react-icons/pi";
import ResultModal from "@/components/shared/ResultModal";

export default function AnalisysSection(){
  const searchParams = useSearchParams();
  const nome = searchParams?.get("nome") ?? "Solicitação";
  const curso = searchParams?.get("curso") ?? "Curso não informado";
  const data = searchParams?.get("data") ?? "Data não informada";
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleConfirm() {
    console.log("✅ Disciplinas selecionadas:", selected);
    setIsModalOpen(true);
  }
    return (
        <div className="space-y-12 w-full ">
          <div className="flex flex-col gap-0 mb-0">
            <div className="flex justify-between items-center">
              <span className="flex gap-2">
                <PiCaretLeft size={18} className="text-primary-300"/>
                <a href="/aproveitamentos">Voltar</a>
                </span>
                <Button className="w-auto!" type="secondary" label="Baixar histórico" icon buttonIcon="download"></Button>
            </div>
            <PageHeader  
            title={nome}
            description={curso} 
            subtitle={`${count} disciplinas analisadas`}/>
        </div>
        <div className="w-full flex flex-col gap-4 items-start landscape:items-end">
            <AnalisysTable  onCountChange={setCount} onSelectionChange={setSelected}/>
            {
            <Button label="Confirmar aproveitamento" onClick={handleConfirm}></Button>}
        </div>

        <ResultModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        type="success"
        hasInfoTable
        infoData={{
          nome: nome,
          curso: curso,
          disciplinas: selected.length,
          solicitacao: data,
          conferencia: "hojeee",
        }}
/>
      </div>
    );
}

