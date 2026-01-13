"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import SidebarButton from "./SidebarButton";
import logoUnieuro from "@/assets/logo_unieuro.svg";
import logoUnieuroMin from "@/assets/logo_unieuro_min.svg";
import { api } from "@/infra/http/api";
import { capitalizeWords } from "@/utils/capitalizeString";

import {
  IoChevronDown,
  IoGridOutline,
  IoPersonAddOutline,
  IoFileTrayFullOutline,
  IoPerson,
} from "react-icons/io5";
import { PiClockCounterClockwise, PiSidebarSimple, PiSignOut } from "react-icons/pi";

export default function Sidebar() {

  interface Perfil {
  nome: string;
}

  const [collapsed, setCollapsed] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [loadingPerfil, setLoadingPerfil] = useState(true);
  const router = useRouter();

  const handleLogout = () => {
    Cookies.remove("aprovia.token");
    router.push("/");
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


   const profileData = useCallback(async () => {
    try {
      const response = await api.get<Perfil>("/perfil");
      setPerfil(response.data);
    } catch (error) {
      console.error("Erro ao carregar perfil", error);
    } finally {
      setLoadingPerfil(false);
    }
  }, []);

   

useEffect(() => {
  profileData();
}, [profileData]);

  return (
    <aside
      className={`flex flex-col top-0 left-0 max-h-screen relative portrait:absolute bg-primary-50 border-r-2 border-primary-200 py-4 sm:py-8 h-full place-content-between transition-all duration-300 z-50 ${
        collapsed ? "w-16 sm:w-24" : "w-64 sm:w-80 pl-4 sm:pl-8"
      }`}
    >
      <div className="flex flex-col w-full gap-8 sm:gap-16 items-center">
        <span
          className={`flex h-10 w-full items-center justify-between ${
            collapsed ? "px-2 sm:px-4" : "pr-4 sm:pr-8"
          }`}
        >
          <Image
            src={collapsed ? logoUnieuroMin : logoUnieuro}
            alt="Logo Unieuro"
            className={`transition-all duration-300 cursor-pointer h-8 sm:h-10 ${
              collapsed ? "w-full" : "w-32 sm:w-40"
            }`}
            onClick={() => setCollapsed(false)}
          />
          {!collapsed && (
            <PiSidebarSimple
              size={20}
              className="sm:w-6 sm:h-6 text-primary-300 cursor-pointer shrink-0"
              onClick={() => setCollapsed(!collapsed)}
            />
          )}
        </span>

        <nav className="flex flex-col w-full">
          <SidebarButton
            icon={<IoGridOutline />}
            label="Dashboard"
            path="/dashboard"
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
        <div className="relative w-full pr-4 sm:pr-8" ref={menuRef}>
          
          <div
            className="flex items-center gap-2 sm:gap-4 justify-between cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
          <span className="flex items-center gap-2 sm:gap-4">
              <IoPerson
                size={18}
                className={`text-primary-300 transition-transform duration-200 shrink-0 sm:w-5 sm:h-5 
                }`}
              />
              <div className="flex flex-col min-w-0">
                <h3 className="text-sm sm:text-md font-medium truncate">
                    {loadingPerfil ? "Carregando..." : capitalizeWords(perfil?.nome ?? "Usuário")}
                </h3>
                <h4 className="text-xs text-gray-500 truncate">
                  coordenador
                </h4>
              </div>
          </span>
            <IoChevronDown
              size={18}
              className={`text-primary-300 transition-transform duration-200 shrink-0 sm:w-5 sm:h-5 ${
                menuOpen ? "rotate-180" : ""
              }`}
            />
          </div>

          {menuOpen && (
            <div
              className="
                absolute bottom-12 right-6 bg-white border border-gray-200
                shadow-lg rounded-sm py-2 px-4 w-32 z-10 hover:text-primary-red!
                flex flex-col gap-2 text-sm cursor-pointer hover:bg-primary-400
              "
            >
              <button
                onClick={handleLogout}
                className="
                  text-left  rounded-sm py-1 px-2 flex items-center gap-2 cursor-pointer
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
