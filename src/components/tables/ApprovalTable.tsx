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
import AnalisysSection from "@/pages/AnalisysSection";

type Status = "pendente" | "atrasado" | "concluido"

interface ApprovalTableProps {
  filters: {
    orderBy: string;
    orderDirection: string;
    status: string[];
    searchTerm: string;
  };
  onCountChange?: (count: number) => void; 
}

interface Request {
  nome: string
  curso: string
  dataSolicitacao: string
  prazoAnalise: string
  analise?: boolean
}

const requests: Request[] = [
  {
    nome: "Fulano",
    curso: "Medicina",
    dataSolicitacao: "15/09/2025",
    prazoAnalise: "24/09/2025",
    analise: false,
  },
  {
    nome: "Laura Silva",
    curso: "Medicina",
    dataSolicitacao: "16/09/2025",
    prazoAnalise: "25/09/2025",
    analise: false,
  },
  {
    nome: "Laura Melo",
    curso: "Medicina",
    dataSolicitacao: "18/10/2025",
    prazoAnalise: "27/10/2025",
    analise: true,
  },
  {
    nome: "Pessoa",
    curso: "Medicina",
    dataSolicitacao: "15/09/2025",
    prazoAnalise: "24/09/2025",
    analise: false,
  },
  {
    nome: "Teste",
    curso: "Medicina",
    dataSolicitacao: "28/10/2025",
    prazoAnalise: "03/11/2025",
    analise: false,
  },
  {
    nome: "Aluno",
    curso: "Medicina",
    dataSolicitacao: "20/10/2025",
    prazoAnalise: "30/10/2025",
    analise: true,
  },
  {
    nome: "Teste",
    curso: "Medicina",
    dataSolicitacao: "28/10/2025",
    prazoAnalise: "03/11/2025",
    analise: true,
  },
]



export function ApprovalTable({ filters, onCountChange }: ApprovalTableProps) {

  
  const { currentPage } = useApprovalPage();
  const router = useRouter();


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



  return (
    <div className="w-full rounded-md border border-gray-200 overflow-hidden">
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
                    onClick={() => router.push(`/analiseDeDisciplina?nome=${encodeURIComponent(request.nome)}&curso=${encodeURIComponent(request.curso)}`)}/>
                  : <Button label="Vizualisar" size="sm" icon buttonIcon="see" type="secondary"
                    onClick={() => router.push(`/analiseDeDisciplina?nome=${encodeURIComponent(request.nome)}&curso=${encodeURIComponent(request.curso)}`
)}/>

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

