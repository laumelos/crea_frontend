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

type Status = "pendente" | "atrasado" | "concluido"

interface ApprovalTableProps {
  filters: {
    orderBy: string;
    orderDirection: string;
    status: string[];
  };
}

interface Request {
  nome: string
  curso: string
  dataSolicitacao: string
  prazoAnalise: string
  status: Status
}

const requests: Request[] = [
  {
    nome: "Nome do aluno ingressante",
    curso: "Medicina",
    dataSolicitacao: "15/09/2025",
    prazoAnalise: "24/09/2025",
    status: "pendente",
  },
  {
    nome: "Nome do aluno ingressante",
    curso: "Medicina",
    dataSolicitacao: "16/09/2025",
    prazoAnalise: "25/09/2025",
    status: "pendente",
  },
  {
    nome: "Nome do aluno ingressante",
    curso: "Medicina",
    dataSolicitacao: "18/10/2025",
    prazoAnalise: "27/10/2025",
    status: "atrasado",
  },
]

export function ApprovalTable({ filters }: ApprovalTableProps) {

  let filteredRequests = [...requests];

  if (filters.status.length > 0) {
    filteredRequests = filteredRequests.filter((r) => filters.status.includes(r.status));
  }

  filteredRequests.sort((a, b) => {
    const field = filters.orderBy === "requestDate" ? "dataSolicitacao" : "prazoAnalise";
    const dateA = new Date(a[field].split("/").reverse().join("-"));
    const dateB = new Date(b[field].split("/").reverse().join("-"));
    return filters.orderDirection === "desc" ? +dateB - +dateA : +dateA - +dateB;
  });

  return (
    <div className="rounded-md border border-gray-200 overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Curso</TableHead>
            <TableHead>Data da solicitação</TableHead>
            <TableHead>Prazo de análise</TableHead>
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
                  <StatusTag status={request.status} />
                </TableCell>
                <TableCell className="text-right">
                  <Button label="Analisar" size="sm" icon buttonIcon="search" />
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

