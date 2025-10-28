"use client";

import { useState } from "react"
import { IoSearch } from "react-icons/io5";


export function SearchBar() {
  const [term, setTerm] = useState("")

  function handleSearch() {
    console.log("Buscando por:", term)
  }

  return (
    <div
      className="
        flex items-center gap-2
        border border-primary-200 bg-white
        rounded-sm
        pr-2 py-1
        hover:border-primary-300 active:scale-95
          transition-all duration-150
      "
    >
     
    <IoSearch size={18}  onClick={handleSearch} className="w-auto pl-2 cursor-pointer text-primary-300"/>

    <input
        type="text"
        placeholder="Pesquisar..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        className="
            flex-1 outline-none bg-transparent
            text-primary-600 placeholder-primary-300
        "
    />
    </div>
  )
}
