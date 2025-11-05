"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import SidebarButton from "./SidebarButton";
import logoUnieuro from "@/assets/logo_unieuro.svg";
import logoUnieuroMin from "@/assets/logo_unieuro_min.svg";
import {
  IoChevronDown,
  IoGridOutline,
  IoPersonAddOutline,
  IoFileTrayFullOutline,
} from "react-icons/io5";
import { PiClockCounterClockwise, PiSidebarSimple, PiSignOut } from "react-icons/pi";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Fechar o menu ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <aside
      className={`flex flex-col bg-primary-50 border-r-2 border-primary-200 py-8 h-full place-content-between transition-all duration-300 ${
        collapsed ? "w-24" : "w-80 pl-8"
      }`}
    >
      <div className="flex flex-col w-full gap-16 items-center">
        <span
          className={`flex h-10 w-full items-center justify-between ${
            collapsed ? "px-4" : "pr-8"
          }`}
        >
          <Image
            src={collapsed ? logoUnieuroMin : logoUnieuro}
            alt="Logo Unieuro"
            className={`transition-all duration-300 w-40 cursor-pointer h-10 ${
              collapsed ? "w-full" : "w-40"
            }`}
            onClick={() => setCollapsed(false)}
          />
          {!collapsed && (
            <PiSidebarSimple
              size={24}
              onClick={() => setCollapsed(!collapsed)}
              className="text-primary-300 cursor-pointer"
            />
          )}
        </span>

        <nav className="flex flex-col w-full">
          <SidebarButton
            icon={<IoGridOutline />}
            label="Dashboard"
            path="/"
            collapsed={collapsed}
          />
          <SidebarButton
            icon={<IoPersonAddOutline />}
            label="Novo Aproveitamento"
            path="/novoAproveitamento"
            collapsed={collapsed}
          />
          <SidebarButton
            icon={<IoFileTrayFullOutline />}
            label="Aproveitamentos"
            path="/aproveitamentos"
            collapsed={collapsed}
          />
          <SidebarButton
            icon={<PiClockCounterClockwise />}
            label="Histórico"
            path="/historicoDeAproveitamentos"
            collapsed={collapsed}
          />
        </nav>
      </div>

      {!collapsed && (
        <div className="relative w-full pr-8" ref={menuRef}>
          <div
            className="flex items-center gap-4 justify-between cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="flex flex-col">
              <h3 className="text-md font-medium">Nome Coordenador</h3>
              <h4 className="text-xs text-gray-500">
                nomecoordenador@gmail.com
              </h4>
            </div>
            <IoChevronDown
              size={22}
              className={`text-primary-300 transition-transform duration-200 ${
                menuOpen ? "rotate-180" : ""
              }`}
            />
          </div>

          {menuOpen && (
            <div
              className="
                absolute bottom-12 right-6 bg-white border border-gray-200
                shadow-lg rounded-sm py-2 px-4 w-32 z-10 hover:text-primary-red!
                flex flex-col gap-2 text-sm
              "
            >
              <button
                onClick={() => console.log("Sair")}
                className="
                  text-left  rounded-sm py-1 px-2 flex items-center gap-2
                "
              >
                <PiSignOut size={18} />
                Sair
              </button>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
