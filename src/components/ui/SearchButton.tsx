"use client";

import { useState } from "react"
import { IoClose, IoSearch } from "react-icons/io5";

interface SearchBarProps {
  onChangeFilters: (filters: any) => void;
}

export function SearchBar({ onChangeFilters }: SearchBarProps) {
  const [term, setTerm] = useState("")


  function handleSearch(value: string) {
    console.log("Buscando por:", term)
    setTerm(value);
    onChangeFilters((prev: any) => ({
      ...prev,
      searchTerm: value, 
    }));
  }

    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault(); 
      handleSearch(term); 
    }
  }

  return (
    <div
      className="
        w-40 md:w-64 flex items-center gap-2
        border border-primary-200 bg-white
        rounded-sm pr-2 py-1
        hover:border-primary-300 active:scale-95
          transition-all duration-150
      "
    >

    <button onClick={() => handleSearch(term)}><IoSearch size={18} className="w-auto pl-2 cursor-pointer text-primary-300" /></button>

    <input
        type="text"
        placeholder="Pesquisar..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        onKeyDown={handleKeyDown}
        className="
            w-full flex-1 outline-none bg-transparent
            text-primary-600 placeholder-primary-300
        "
    />
    {term && (
      <button
        onClick={() => handleSearch("")}
        className="
         text-sm text-primary-300!   
        "
      >
        <IoClose size={18} className="w-auto cursor-pointer bg-primary-200 color-primary-300 rounded-full p-0.5" />
      </button>
    )}
  </div>
  )
}
