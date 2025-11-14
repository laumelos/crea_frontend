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

type Status = "pendente" | "atrasado" | "concluido"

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

interface Request {
  nome: string
  curso: string
  dataSolicitacao: string
  prazoAnalise: string
  analise?: boolean
}



export function ApprovalTable({ filters, onCountChange }: ApprovalTableProps) {
  const { currentPage } = useApprovalPage();
  const router = useRouter();
  const { data, loading, error } = useApproval();
  const { setCurrentRequestId } = useApprovalPage();

function handleSelectRequest(id: number) {
  setCurrentRequestId(id);
  router.push(`/analiseDeDisciplina?id=${id}`); // ou o caminho certo da tela de análise
}

  const requests = data.map((item) => ({
     id: item.id,
    nome: item.nomeAluno,
    curso: item.cursoDestino,
    dataSolicitacao: new Date(item.dataSolicitacao).toLocaleDateString("pt-BR"),
    prazoAnalise: new Date(item.dataAnalise).toLocaleDateString("pt-BR"),
    analise: item.status !== "PENDENTE", 
  }));

  function getStatus(req: Request): Status {
  const prazoDate = new Date(req.prazoAnalise.split("/").reverse().join("-"));
  const today = new Date();

  if (req.analise) return "concluido";
  if (prazoDate < today) return "atrasado";
  return "pendente";
}

  let filteredRequests = [...requests];

  if (filters.status.length > 0) {
    filteredRequests = filteredRequests.filter((r) => filters.status.includes(getStatus(r)));
  }

  if (filters.searchTerm) {
  const term = filters.searchTerm.toLowerCase();
  filteredRequests = filteredRequests.filter((r) =>
    r.nome.toLowerCase().includes(term)
  );
}

  filteredRequests.sort((a, b) => {
    const field = filters.orderBy === "requestDate" ? "dataSolicitacao" : "prazoAnalise";
    const dateA = new Date(a[field].split("/").reverse().join("-"));
    const dateB = new Date(b[field].split("/").reverse().join("-"));
    return filters.orderDirection === "desc" ? +dateB - +dateA : +dateA - +dateB;
  });

  useEffect(() => {
    if (onCountChange) {
      onCountChange(filteredRequests.length);
    }
  }, [filteredRequests.length, onCountChange]);

  if (loading) {
    return (
        <Image 
            src={loadingGif} // Passa o objeto completo 'StaticImageData'
            alt="Carregando" 
            unoptimized
            width={50} 
            height={50}
        />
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
                <TableCell className="font-medium">{request.nome}</TableCell>
                <TableCell>{request.curso}</TableCell>
                <TableCell>{request.dataSolicitacao}</TableCell>
                <TableCell>{request.prazoAnalise}</TableCell>
                <TableCell>
                  <StatusTag status={getStatus(request)} />
                </TableCell>
                <TableCell className="text-right">
                  {
                    currentPage == "approval" 
                  ? <Button label="Analisar" size="sm" icon buttonIcon="search" 
                    onClick={() => handleSelectRequest(request.id)}/>
/*                                         onClick={() => router.push(`/analiseDeDisciplina?id=${request.id}`)}></Button>
 */
                  : <Button label="Baixar relatório" size="sm" icon buttonIcon="download" type="secondary"
                  onClick={() => (console.log("download"))}/>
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

