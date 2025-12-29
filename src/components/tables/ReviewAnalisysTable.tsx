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
import { Analise, mapStatusAnalise, StatusAnalise } from "@/types/aprovia"

interface ReviewDetailsProps {
  subject: Analise;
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
                 mapStatusAnalise(subject.status) === "aproveitavel"
                    ? "before:text-secondary-green"
                    : mapStatusAnalise(subject.status) === "inconclusivo"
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
                  <TableHead className="w-1/2!">Disciplina IES origem</TableHead>
                  <TableHead className="w-1/2!">Disciplina Euro</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                <TableRow>
                  <TableCell className="w-2/12">Ementa</TableCell>
                  <TableCell className="w-1/2!">{subject.ementaOrigem}</TableCell>
                  <TableCell className="w-1/2!">{subject.ementaEuro}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="w-2/12">Carga horária</TableCell>
                  <TableCell className="w-1/2!">{subject.chOrigem}</TableCell>
                  <TableCell className="w-1/2!">{subject.chEuro}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="w-min!">Média</TableCell>
                  <TableCell className="w-1/2!">{subject.nota}</TableCell>
                  <TableCell className="w-1/2!">-</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="w-min!">Frequência</TableCell>
                  <TableCell className="w-1/2!">{subject.frequencia}</TableCell>
                  <TableCell className="w-1/2!">-</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </motion.div>
      </TableCell>
    </motion.tr>
  );
}
