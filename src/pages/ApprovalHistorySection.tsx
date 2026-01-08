"use client";

import {useState, useEffect} from "react";
import {ApprovalTable} from "@/components/tables/ApprovalTable";
import PageHeader from "@/components/shared/layout/PageHeader";
import {Toolbar} from "@/components/ui/Toolbar";
import { useApprovalPage } from "@/context/ApprovalPageContext";
import { useApproval } from "@/context/ApprovalContext";
import { useRouter } from "next/navigation";

export default function ApprovalHistorySection() {
    const [count, setCount] = useState(0);
    const { setCurrentPage } = useApprovalPage();
    const { setCurrentRequestId } = useApprovalPage();
    const { refetch } = useApproval();
    const router = useRouter();

    useEffect(() => {
      setCurrentPage("history");
      refetch();
    }, []);

    function handleSelectRequest(id: number) {
    setCurrentRequestId(id);
    router.push("/analiseDeDisciplina");
  }


    const [filters, setFilters] = useState({
      orderBy: "dataAnalise",
      orderDirection: "asc",
      status: ["concluido"],
      searchTerm: "",
    });

    useEffect(() => {
      setFilters({
        orderBy: "dataAnalise",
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
           <ApprovalTable filters={filters} onCountChange={setCount} onSelectRequest={handleSelectRequest} />
        </div>
      </div>
    );
}