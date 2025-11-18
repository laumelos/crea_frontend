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
import { useEffect, useState, useMemo } from "react";
import {  useSearchParams } from "next/navigation";
import { PiFileMagnifyingGlass, PiX, PiXBold} from "react-icons/pi"
import { AnimatePresence } from "framer-motion"; 
import React from "react";
import { ReviewDetails } from "@/components/tables/ReviewAnalisysTable";
import { useApproval } from "@/context/ApprovalContext";
import loadingGif from "@/assets/loading.gif"
import Image from 'next/image';

type Status = "aproveitavel" | "inconclusivo" | "naoAproveitavel";

interface AnalisysTableProps {
  onCountChange?: (count: number) => void; 
  onSelectionChange?: (selectedIds: number[]) => void; 
}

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


export function AnalisysTable({ onCountChange, onSelectionChange }: AnalisysTableProps) {

    const { data, loading } = useApproval();
    const searchParams = useSearchParams();
    const id = Number(searchParams?.get("id"));
    const selectedRequest = data.find((item) => item.id === id);

  const subjects = useMemo(() => {
    return selectedRequest?.analises?.map((a) => ({
      id: a.id,
      disciplineOrigem: a.disciplineOrigem,
      disciplinaEuro: a.disciplinaEuro,
      percentualCompativelEmenta: a.percentualCompativelEmenta,
      percentualCompativelCh: a.percentualCompativelCh,
      status: mapStatus(a.status),
      ementaOrigem: a.ementaOrigem,
      ementaEuro: a.ementaEuro,
      chOrigem: a.chOrigem,
      chEuro: a.chEuro,
      justificativa: a.justificativa ?? 'Nenhuma justificativa fornecida.',
      nota: a.nota,
      frequencia: a.frequencia,
    })) ?? [];
    }, [selectedRequest]);
  const [selected, setSelected] = useState<number[]>([]);

  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  useEffect(() => {
      if (subjects.length > 0) {
          if (selected.length === 0) { 
              const defaultSelected = subjects
                  .filter((s) => s.status === "aproveitavel")
                  .map((s) => s.id);
              
              setSelected(defaultSelected);
          }
      }
  }, [subjects, selected.length]);


  useEffect(() => {
    if (onCountChange) {
      onCountChange(subjects.length);
    }
  }, [onCountChange]);

useEffect(() => {
  if (onSelectionChange) {
    const ids = subjects
      .filter((s) => selected.includes(s.id))
      .map((s) => s.id);

    onSelectionChange(ids);
  }
}, [selected, onSelectionChange, subjects]);


  function toggleSelect(id: number) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  }

  function reviewAnalisys(id: number){
    setExpandedRow((prev) => (prev === id ? null : id));  }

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
    <div className="w-full rounded-md border border-gray-200 overflow-x-auto z-0">
      <Table>
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead>Disciplina Euro</TableHead>
            <TableHead>Disciplina IES origem</TableHead>
            <TableHead>CH (%)</TableHead>
            <TableHead>Ementa (%)</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-36! text-right!">Aproveitar</TableHead>
          </TableRow>
        </TableHeader>

         <TableBody>
          {subjects.length > 0 ? (
            subjects.map((subject, index) => (
              <React.Fragment key={subject.id}>
                <TableRow className="hover:bg-primary-50 transition-colors">
                  <TableCell className="font-medium">{subject.disciplinaEuro}</TableCell>
                  <TableCell>{subject.disciplineOrigem}</TableCell>
                  <TableCell>{subject.percentualCompativelEmenta}</TableCell>
                  <TableCell>{subject.percentualCompativelCh}</TableCell>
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

