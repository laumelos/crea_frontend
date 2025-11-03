"use client";

import {useState, useEffect} from "react";
import {ApprovalTable} from "@/components/tables/ApprovalTable";
import PageHeader from "@/components/shared/layout/PageHeader";
import {Toolbar} from "@/components/ui/Toolbar";
export default function ApprovalHistorySection() {
  
    const [filters, setFilters] = useState({
      orderBy: "prazoAnalise",
      orderDirection: "asc",
      status: ["concluido"],
      searchTerm: "",
    });

    useEffect(() => {
      setFilters({
        orderBy: "prazoAnalise",
        orderDirection: "asc",
        status: ["concluido"],
        searchTerm: "",
      });
    }, []);

    return (
        <div className="space-y-12">
        <PageHeader  
        title="Análises finalizadas" 
        description="Aqui você pode verificar os as analises de aproveitamentos já concluídas." 
        subtitle="5 aproveitamentos finalizados"/>
        <div className="flex flex-col gap-4">
          <Toolbar onChangeFilters={setFilters} sectionStatus={"history"}/>
          <ApprovalTable filters={filters} />
        </div>
      </div>
    );
}