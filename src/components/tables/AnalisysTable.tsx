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
import { PiFileMagnifyingGlass} from "react-icons/pi"

type Status = "aproveitavel" | "inconclusivo" | "naoAproveitavel";

interface AnalisysTableProps {
  onCountChange?: (count: number) => void; 
  onSelectionChange?: (selected: Request[]) => void; 
}

interface Request {
  id: string
  disciplinaCeuma: string
  disciplinaOrigem: string
  ementa: string
  ch: string
  status: Status
}

const subjects: Request[] = [
  {
    id: "1",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    ementa: "90%",
    ch: "80%",
    status: "aproveitavel"
  },
  {
    id: "2",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    ementa: "90%",
    ch: "85%",
    status: "inconclusivo"
  },
  {
    id: "3",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    ementa: "75%",
    ch: "90%",
    status: "naoAproveitavel"
  },
  {
    id: "4",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
     ementa: "100%",
    ch: "88%",
    status: "aproveitavel"
  },
  {
    id: "5",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    ementa: "90%",
    ch: "80%",
    status: "inconclusivo"
  },
  {
    id: "6",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    ementa: "100%",
    ch: "78%",
    status: "aproveitavel"
  },
  {
    id: "7",
    disciplinaCeuma: "Odontologia",
    disciplinaOrigem: "Medicina",
    ementa: "70%",
    ch: "100%",
    status: "naoAproveitavel"
  },
]

export function AnalisysTable({ onCountChange, onSelectionChange }: AnalisysTableProps) {

    const router = useRouter();
    const [selected, setSelected] = useState<string[]>(() =>
    subjects.filter((s) => s.status === "aproveitavel").map((s) => s.id)
  );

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

  return (
    <div className="w-full rounded-md border border-gray-200 overflow-hidden">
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
              <TableRow key={index} className="hover:bg-gray-50 transition-colors">
                <TableCell className="font-medium">{subject.disciplinaCeuma}</TableCell>
                <TableCell>{subject.disciplinaOrigem}</TableCell>
                <TableCell>{subject.ementa}</TableCell>
                <TableCell>{subject.ch}</TableCell>
                <TableCell>
                  <StatusTag status={subject.status}/>
                </TableCell>
                <TableCell className="flex gap-4 align-center justify-end w-36!">
                  {
                    subject.status=="inconclusivo" 
                    ? <Button size="sm" label="Revisar" icon buttonIcon="docSearch"></Button>
                    : <button><PiFileMagnifyingGlass size={22} className="text-primary-300"/></button>
                  }
                  <input
                    type="checkbox"
                    checked={selected.includes(subject.id)}
                    onChange={() => toggleSelect(subject.id)}
                  />
                  </TableCell>
              </TableRow>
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

