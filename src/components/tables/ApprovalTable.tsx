"use client"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";


import { Button } from "../ui/Button"
import { StatusTag } from "../ui/StatusTag"
import { useApprovalPage } from "@/context/ApprovalPageContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApproval } from "@/context/ApprovalContext";
import loadingGif from "@/assets/loading.gif"
import Image from 'next/image';
import { mapStatusSolicitacao, StatusSolicitacao } from "@/types/aprovia";
import { api } from "@/infra/http/api";


interface ApprovalTableProps {
  filters: {
    orderBy: string;
    orderDirection: string;
    status: string[];
    searchTerm: string;
  };
  onCountChange?: (count: number) => void; 
  onSelectRequest: (id: number) => void;
}

export function ApprovalTable({ filters, onCountChange }: ApprovalTableProps) {
  const { currentPage, setCurrentRequestId } = useApprovalPage();

  const router = useRouter();
  const { data, loading, error } = useApproval();

  function handleSelectRequest(id: number) {
  setCurrentRequestId(id);
  router.push(`/analiseDeDisciplina?id=${id}`);
}

async function handleDownloadReport(id: number) {
  try {
    const response = await api.get(`/relatorio/aproveitamento/${id}`, {
      responseType: 'blob',
    });

    const blob = new Blob([response.data], { type: 'application/docx' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `relatorio-aproveitamento-${id}.docx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Erro ao baixar relatório:', error);
    alert('Erro ao baixar o relatório. Por favor, tente novamente.');
  }
}

  function parseDateOnly(dateString?: string | null) {
  if (!dateString) return null;

  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}



const requests = data.map((item) => ({
  id: item.id,
  nomeAluno: capitalizeWords(item.nomeAluno),
  cursoDestino: capitalizeFirstLetter(item.cursoDestino),
  dataSolicitacao: parseDateOnly(item.dataSolicitacao),
  dataAnalise: parseDateOnly(item.dataAnalise),
  analise: item.status.toLowerCase() !== "pendente",
  status: mapStatusSolicitacao(item.status),
}));


  function capitalizeFirstLetter(text: string) {
    if (!text) return text;
    const lower = text.toLowerCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }

  function capitalizeWords(text: string) {
    if (!text) return text;
    return text
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }


  //ocultar solicitações em processamento
  function hasValidName(nome?: string) {
    return Boolean(nome && nome.trim().length > 0);
  }

  let filteredRequests = [...requests];

  //ocultar solicitações em processamento
  filteredRequests = filteredRequests.filter((r) =>
    hasValidName(r.nomeAluno)
  );

  if (filters.status.length > 0) {
    filteredRequests = filteredRequests.filter((r) =>
      filters.status.includes(r.status?.toLowerCase())
    );
  }

  if (filters.searchTerm) {
  const term = filters.searchTerm.toLowerCase();
  filteredRequests = filteredRequests.filter((r) =>
    r.nomeAluno.toLowerCase().includes(term)
  );
}

filteredRequests.sort((a, b) => {
  const field =
    filters.orderBy === "requestDate"
      ? "dataSolicitacao"
      : "dataAnalise";

  const timeA = a[field]?.getTime() ?? 0;
  const timeB = b[field]?.getTime() ?? 0;

  return filters.orderDirection === "desc"
    ? timeB - timeA
    : timeA - timeB;
});

  useEffect(() => {
    if (onCountChange) {
      onCountChange(filteredRequests.length);
    }
  }, [filteredRequests.length, onCountChange]);

  if (loading) {
    return (
      <div className="w-full flex flex-col items-center justify-center">
          <Image 
              src={loadingGif} 
              alt="Carregando" 
              unoptimized
              width={100} 
              height={100}
          />
          <h2>Carregando análises...</h2>
        </div>
    );
  }
  return (
    <div className="w-auto rounded-md border border-gray-200 overflow-x-auto z-0 ">
      <Table>
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Curso</TableHead>
            <TableHead>Data da solicitação</TableHead>
            <TableHead>{currentPage=="approval" ? "Prazo de análise" : "Data de aprovação"}</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right pr-6">Ações</TableHead>
          </TableRow>
        </TableHeader>

         <TableBody>
          {filteredRequests.length > 0 ? (
            filteredRequests.map((request, index) => (
              <TableRow key={index} className="hover:bg-gray-50 transition-colors">
                <TableCell className="font-medium">{request.nomeAluno}</TableCell>
                <TableCell>{request.cursoDestino}</TableCell>
                <TableCell>  
                  {request.dataSolicitacao
                  ? request.dataSolicitacao.toLocaleDateString("pt-BR")
                  : "-"}
                </TableCell>
                <TableCell>
                  {request.dataAnalise
                  ? request.dataAnalise.toLocaleDateString("pt-BR")
                  : "-"}
                </TableCell>
                <TableCell>
                  <StatusTag status={request.status?.toLowerCase() as StatusSolicitacao} />
                </TableCell>
                <TableCell className="text-right">
                  {
                    currentPage == "approval"
                  ? <Button label="Analisar" size="sm" icon buttonIcon="search"
                    onClick={() => handleSelectRequest(request.id)}/>
                  : <Button label="Baixar relatório" size="sm" icon buttonIcon="download" 
                  onClick={() => handleDownloadReport(request.id)}/>
                  }
                  </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="text-center! py-8 text-gray-500">
                <p>Nenhuma solicitação encontrada. Tente aplicar outros filtros!</p>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

