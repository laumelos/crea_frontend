"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { motion } from "framer-motion";
import { PiXBold } from "react-icons/pi";
import { StatusTag } from "../ui/StatusTag";

type Status = "aproveitavel" | "inconclusivo" | "naoAproveitavel";


interface Request {
  id: number;
  disciplineOrigem: string;
  disciplinaEuro: string;
  ementaOrigem: string;
  ementaEuro: string;
  chOrigem: string;
  chEuro: string;
  percentualCompativelEmenta: string;
  percentualCompativelCh: string;
  status: string;
  justificativa: string;               
  nota: string;
  frequencia: string;
}


function mapStatus(apiStatus: string): Status {
  switch (apiStatus.toUpperCase()) {
    case "APROVEITÁVEL":
    case "APROVEITAVEL":
      return "aproveitavel";
    case "INCONCLUSIVO":
      return "inconclusivo";
    case "NÃO APROVEITÁVEL":
    case "NAO APROVEITAVEL":
    case "NAO_APROVEITAVEL":
      return "naoAproveitavel";
    default:
      console.warn("Status desconhecido recebido da API:", apiStatus);
      return "inconclusivo"; 
  }
}


interface ReviewDetailsProps {
  subject: Request;
  onClose: (id: number) => void;
}

export function ReviewDetails({ subject, onClose }: ReviewDetailsProps) {
  return (
    <motion.tr id="reviewAnalisysTable"
      key={`${subject.id}-details`}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      style={{ overflow: "hidden" }}
    >
      <TableCell  colSpan={6} className="p-6">
        <motion.div layout>
          <div className="flex flex-col gap-2">
            <div className="w-full flex justify-between mb-2">
              <div
                className={`flex flex-col relative before:content-['•'] before:text-6xl/6! before:absolute before:left-0 pl-8
                ${
                 mapStatus(subject.status) === "aproveitavel"
                    ? "before:text-secondary-green"
                    : mapStatus(subject.status) === "inconclusivo"
                    ? "before:text-secondary-yellow"
                    : "before:text-secondary-red"
                }`}
              >
                <h2 className="text-primary-600! w-auto">Revisão da análise</h2>
                <h2 className="text-wrap">{subject.justificativa}
                </h2>
              </div>
              <PiXBold
                className="text-primary-300 cursor-pointer w-2"
                size={22}
                onClick={() => onClose(subject.id)}
              />
            </div>

            <Table >
              <TableHeader className="bg-primary-100 border-b border-gray-200 ">
                <TableRow>
                  <TableHead className="w-min!">Componentes</TableHead>
                  <TableHead>Disciplina Ceuma</TableHead>
                  <TableHead>Disciplina IES origem</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                <TableRow>
                  <TableCell className="w-min!">Ementa</TableCell>
                  <TableCell>{subject.ementaEuro}</TableCell>
                  <TableCell>{subject.ementaOrigem}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="w-min!">Carga horária</TableCell>
                  <TableCell>{subject.chEuro}</TableCell>
                  <TableCell>{subject.chOrigem}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="w-min!">Média</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell>{subject.nota}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="w-min!">Frequência</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell>{subject.frequencia}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </motion.div>
      </TableCell>
    </motion.tr>
  );
}
