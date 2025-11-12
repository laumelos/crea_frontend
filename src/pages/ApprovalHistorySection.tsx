"use client";

import {useState, useEffect} from "react";
import {ApprovalTable} from "@/components/tables/ApprovalTable";
import PageHeader from "@/components/shared/layout/PageHeader";
import {Toolbar} from "@/components/ui/Toolbar";
import { useApprovalPage } from "@/context/ApprovalPageContext";

export default function ApprovalHistorySection() {
    const [count, setCount] = useState(0);
    const { setCurrentPage } = useApprovalPage();

    useEffect(() => {
      setCurrentPage("history");
    }, [setCurrentPage]);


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
        <div className="space-y-12 w-full pb-6">
        <PageHeader  
        title="Análises finalizadas" 
        description="Aqui você pode verificar os as analises de aproveitamentos já concluídas." 
                subtitle={`${count} aproveitamentos finalizados`} />
        <div className="w-full flex flex-col gap-4">
          <Toolbar onChangeFilters={setFilters} />
           <ApprovalTable filters={filters} onCountChange={setCount} />
        </div>
      </div>
    );
}