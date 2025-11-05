"use client";

import { useState } from "react"
import { PiArrowCounterClockwise } from "react-icons/pi";
import { IoFunnelOutline } from "react-icons/io5";
import { Button } from "@/components/ui/Button";
import { StatusTag } from "@/components/ui/StatusTag";

interface FilterMenuProps {
  onChangeFilters: (filters: any) => void;
  sectionStatus: "history" | "approval";
}
export function FilterMenu({ onChangeFilters, sectionStatus }: FilterMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [filters, setFilters] = useState({
    orderBy: "requestDate",
    orderDirection: "desc",
    status: [] as string[],
  });

<<<<<<< Updated upstream
  function handleFilterChange(newFilters: Partial<typeof filters>) {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    onChangeFilters(updated);
=======
  useEffect(() => {
    if (currentPage === "approval") {
      setFilters({
        orderBy: "requestDate",
        orderDirection: "desc",
        status: ["pendente", "atrasado"],
      });
    } else if (currentPage === "history") {
      setFilters({
        orderBy: "requestDate",
        orderDirection: "desc",
        status: ["concluido"],
      });
    }
  }, [currentPage]);

  function handleFilterChange(newFilters: Partial<typeof filters>) {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }

  function applyFilters() {
    const adjustedFilters = {
      ...filters,
      status:
        currentPage === "approval"
          ? filters.status.length ? filters.status : ["pendente", "atrasado"]
          : ["concluido"],
    };
    onChangeFilters(adjustedFilters);
    setIsOpen(false);
  }

  function resetFilters() {
    const defaultFilters =
      currentPage === "approval"
        ? { orderBy: "requestDate", orderDirection: "desc", status: ["pendente", "atrasado"] }
        : { orderBy: "requestDate", orderDirection: "desc", status: ["concluido"] };

    setFilters(defaultFilters);
    onChangeFilters(defaultFilters);
    setIsOpen(false);
>>>>>>> Stashed changes
  }

  return (
    <div className="relative">
  
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          flex items-center gap-2
          border border-gray-200 bg-white text-primary-300!
          px-2 py-1 rounded-sm
          hover:border-primary-300 active:scale-95
          transition-all duration-150
        "
      >
        <IoFunnelOutline size={18} className="text-primary-300"/>
        Filtrar
      </button>

      {isOpen && (
        <div
          className="
            absolute flex flex-col right-0 mt-2 w-max
            bg-white border border-gray-200 rounded-sm
            shadow-lg px-8 py-4 z-50 gap-8
          "
        >
          <h2 className="text-primary-600!">Filtros</h2>
          <div className="flex gap-8">
            <div className="flex flex-col gap-2">
              <p className="text-primary-600 mb-2">Ordenar por</p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="orderBy"
                  value="requestDate"
                  checked={filters.orderBy === "requestDate"}
                  onChange={() => handleFilterChange({ orderBy: "requestDate" })}
                />
                <p>Data da solicitação</p>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="orderBy"
                  value="expirationDate"
                  checked={filters.orderBy === "expirationDate"}
                  onChange={() => handleFilterChange({ orderBy: "expirationDate" })}
                />
                <p>Prazo de análise</p>
              </label>
            </div>
<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
            <div className="flex flex-col gap-2">
              <p className="text-primary-600 mb-2">Ordem</p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="orderDirection"
                  value="desc"
                  checked={filters.orderDirection === "desc"}
                  onChange={() => handleFilterChange({ orderDirection: "desc" })}
                />
                <p>Mais recente primeiro</p>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="orderDirection"
                  value="asc"
                  checked={filters.orderDirection === "asc"}
                  onChange={() => handleFilterChange({ orderDirection: "asc" })}
                />
                <p>Mais antigo primeiro</p>
              </label>
            </div>
          </div>
          <div className={`w-full flex gap-8 items-end ${(sectionStatus=="approval") ? "justify-end" : "justify-between"}`} >
            {sectionStatus=="approval" &&
            <div className="flex flex-col gap-2">
              <p className="text-primary-600 mb-2">Status</p>
              {["pendente", "atrasado"].map((status) => (
                <label key={status} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.status.includes(status)}
                    onChange={(e) => {
                      const updatedStatus = e.target.checked
                        ? [...filters.status, status]
                        : filters.status.filter((s) => s !== status);
                      handleFilterChange({ status: updatedStatus });
                    }}
                  />
                  <StatusTag status={status as any} />
                </label>
              ))}
            </div>
            }
            <div className="w-full justify-end flex flex-row gap-2 h-10">
              <button
                className="flex items-center justify-center rounded-sm w-10 bg-primary-200 text-primary-600"
                onClick={() => {
                  setFilters({ orderBy: "requestDate", orderDirection: "desc", status: [] });
                  onChangeFilters({ orderBy: "requestDate", orderDirection: "desc", status: [] });
                }}
              >
                <PiArrowCounterClockwise size={18} />
              </button>
              <Button label="Filtrar" onClick={() => setIsOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
