"use client";

import {useState, useEffect} from "react";
import {ApprovalTable} from "@/components/tables/ApprovalTable";
import PageHeader from "@/components/shared/layout/PageHeader";
import {Toolbar} from "@/components/ui/Toolbar";
export default function ApprovalSection() {

    const [filters, setFilters] = useState({
      orderBy: "prazoAnalise",
      orderDirection: "asc",
      status: ["pendente", "atrasado"],
      searchTerm: "",
    });

    useEffect(() => {
      setFilters({
        orderBy: "prazoAnalise",
        orderDirection: "asc",
        status: ["pendente", "atrasado"],
        searchTerm: "",
      });
    }, []);
    return (
        <div className="space-y-12">
        <PageHeader  
        title="Conferência de Aproveitamento" 
        description="Aqui você pode verificar e confirmar os aproveitamentos de disciplinas solicitados." 
        subtitle="5 aproveitamentos pendentes para análise"/>
        <div className="flex flex-col gap-4">
          <Toolbar onChangeFilters={setFilters} sectionStatus={"approval"}/>
          <ApprovalTable filters={filters} />
        </div>
      </div>
    );
}