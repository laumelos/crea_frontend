"use client";

import PageHeader from "@/components/shared/layout/PageHeader";
import { useSearchParams } from "next/navigation";
import {AnalisysTable} from "@/components/tables/AnalisysTable";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { PiCaretLeft } from "react-icons/pi";

export default function AnalisysSection(){
  const searchParams = useSearchParams();
  const nome = searchParams?.get("nome") ?? "Solicitação";
  const curso = searchParams?.get("curso") ?? "Curso não informado";
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState<any[]>([]);
  
  function handleConfirm() {
    console.log("✅ Disciplinas selecionadas:", selected);
  }
    return (
        <div className="space-y-12">
          <div className="flex flex-col gap-0 mb-0">
            <div className="flex justify-between">
              <span className="flex gap-2">
                <PiCaretLeft size={18} className="text-primary-300"/>
                <a href="/aproveitamentos">Voltar</a>
                </span>
                <Button type="secondary" label="Baixar histórico" icon buttonIcon="download"></Button>
            </div>
            <PageHeader  
            title={nome}
            description={curso} 
            subtitle={`${count} disciplinas analisadas`}/>
        </div>
        <div className="w-full flex flex-col gap-4 items-end">
            <AnalisysTable  onCountChange={setCount} onSelectionChange={setSelected}/>
            {
            <Button label="Confirmar aproveitamento" onClick={handleConfirm}></Button>}
        </div>
      </div>
    );
}