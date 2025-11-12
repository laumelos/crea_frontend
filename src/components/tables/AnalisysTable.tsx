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
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PiFileMagnifyingGlass, PiX, PiXBold} from "react-icons/pi"
import { motion, AnimatePresence } from "framer-motion"; 
import React from "react";
import { ReviewDetails } from "@/components/tables/ReviewAnalisysTable";

type Status = "aproveitavel" | "inconclusivo" | "naoAproveitavel";

interface AnalisysTableProps {
  onCountChange?: (count: number) => void; 
  onSelectionChange?: (selected: Request[]) => void; 
}

interface Request {
  id: string
  disciplinaCeuma: string
  disciplinaOrigem: string
  taxaEmenta: string
  taxaCh: string
  status: Status
  ementaOrigem: string
  ementaCeuma: string
  chOrigem: string
  chCeuma: string
  bibliografiaOrigem: string
  bibliografiaCeuma: string
  notaMedia: string
  frequencia: string
}

const subjects: Request[] = [
  {
    id: "1",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    taxaEmenta: "90%",
    taxaCh: "80%",
    status: "aproveitavel",
    ementaOrigem:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    ementaCeuma:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    chOrigem:"80h",
    chCeuma:"60h",
    bibliografiaOrigem: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    bibliografiaCeuma: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    notaMedia: "9.0",
    frequencia: "80%",
  },
  {
    id: "2",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    taxaEmenta: "90%",
    taxaCh: "85%",
    status: "inconclusivo",
    ementaOrigem:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    ementaCeuma:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    chOrigem:"80h",
    chCeuma:"60h",
    bibliografiaOrigem: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    bibliografiaCeuma: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    notaMedia: "9.0",
    frequencia: "80%",
    
  },
  {
    id: "3",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    taxaEmenta: "75%",
    taxaCh: "90%",
    status: "naoAproveitavel",
    ementaOrigem:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    ementaCeuma:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    chOrigem:"80h",
    chCeuma:"60h",
    bibliografiaOrigem: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    bibliografiaCeuma: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    notaMedia: "9.0",
    frequencia: "80%",
  },
  {
    id: "4",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
     taxaEmenta: "100%",
    taxaCh: "88%",
    status: "aproveitavel",
    ementaOrigem:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    ementaCeuma:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    chOrigem:"80h",
    chCeuma:"60h",
    bibliografiaOrigem: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    bibliografiaCeuma: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    notaMedia: "9.0",
    frequencia: "80%",
  },
  {
    id: "5",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    taxaEmenta: "90%",
    taxaCh: "80%",
    status: "inconclusivo",
    ementaOrigem:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    ementaCeuma:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    chOrigem:"80h",
    chCeuma:"60h",
    bibliografiaOrigem: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    bibliografiaCeuma: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    notaMedia: "9.0",
    frequencia: "80%",
  },
  {
    id: "6",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    taxaEmenta: "100%",
    taxaCh: "78%",
    status: "aproveitavel",
    ementaOrigem:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    ementaCeuma:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    chOrigem:"80h",
    chCeuma:"60h",
    bibliografiaOrigem: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    bibliografiaCeuma: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    notaMedia: "9.0",
    frequencia: "80%",
  },
  {
    id: "7",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    taxaEmenta: "70%",
    taxaCh: "100%",
    status: "naoAproveitavel",
    ementaOrigem:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    ementaCeuma:"Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    chOrigem:"80h",
    chCeuma:"60h",
    bibliografiaOrigem: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    bibliografiaCeuma: "Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada. Lorem ipsum dolor sit amet consectetur. Blandit interdum dolor sed iaculis risus scelerisque amet. Quis sagittis sagittis nec vel velit. Nec nunc egestas semper augue. Aliquam amet sed viverra malesuada.",
    notaMedia: "9.0",
    frequencia: "80%",
  },
]

export function AnalisysTable({ onCountChange, onSelectionChange }: AnalisysTableProps) {

    const router = useRouter();
    const [selected, setSelected] = useState<string[]>(() =>
    subjects.filter((s) => s.status === "aproveitavel").map((s) => s.id)
  );
  const [expandedRow, setExpandedRow] = useState<string | null>(null); // 👈 linha expandida


  useEffect(() => {
    if (onCountChange) {
      onCountChange(subjects.length);
    }
  }, [onCountChange]);

  useEffect(() => {
    if (onSelectionChange) {
      const selectedSubjects = subjects.filter((s) => selected.includes(s.id));
      onSelectionChange(selectedSubjects);
    }
  }, [selected, onSelectionChange]);

  function toggleSelect(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  }

  function reviewAnalisys(id: string){
    console.log("oi clicou " + id)
    setExpandedRow((prev) => (prev === id ? null : id));
  }

  return (
    <div className="w-full rounded-md border border-gray-200 overflow-x-auto z-0">
      <Table>
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead>Disciplina Ceuma</TableHead>
            <TableHead>Disciplina IES origem</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Ementa (%)</TableHead>
            <TableHead>CH (%)</TableHead>
            <TableHead className="w-36! text-right!">Aproveitar</TableHead>
          </TableRow>
        </TableHeader>

         <TableBody>
          {subjects.length > 0 ? (
            subjects.map((subject, index) => (
              <React.Fragment key={subject.id}>
                <TableRow className="hover:bg-primary-50 transition-colors">
                  <TableCell className="font-medium">{subject.disciplinaCeuma}</TableCell>
                  <TableCell>{subject.disciplinaOrigem}</TableCell>
                  <TableCell>{subject.taxaEmenta}</TableCell>
                  <TableCell>{subject.taxaCh}</TableCell>
                  <TableCell>
                    <StatusTag status={subject.status}/>
                  </TableCell>
                  <TableCell className="flex gap-4 align-center justify-end w-36!">
                    {
                      subject.status=="inconclusivo" 
                      ? <Button size="sm" label="Revisar" icon buttonIcon="docSearch" onClick={() => reviewAnalisys(subject.id)}></Button>
                      : <button><PiFileMagnifyingGlass size={22} className="text-primary-300" onClick={() => reviewAnalisys(subject.id)}/></button>
                    }
                    <input
                      type="checkbox"
                      checked={selected.includes(subject.id)}
                      onChange={() => toggleSelect(subject.id)}
                    />
                    </TableCell>
                </TableRow>
                <AnimatePresence>
                  {expandedRow === subject.id && (
                    <ReviewDetails subject={subject} onClose={reviewAnalisys} />
                  )}
                </AnimatePresence>

              </React.Fragment>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="text-center! py-8 text-primary-300">
                <p>Nenhuma solicitação encontrada. Tente aplicar outros filtros!</p>
              </TableCell>
            </TableRow>
            
          )}
          
        </TableBody>
      </Table>
    </div>
  );
}

