"use client";

import { useState } from "react";
import Image from "next/image";
import SidebarButton from "./SidebarButton";
import logoUnieuro from "@/assets/logo_unieuro.svg";
import logoUnieuroMin from "@/assets/logo_unieuro_min.svg";

import { IoChevronDown, IoGridOutline, IoPersonAddOutline, IoFileTrayFullOutline } from "react-icons/io5";
import { PiClockCounterClockwise, PiSidebarSimple } from "react-icons/pi";

export default function Sidebar(){
    const[collapsed, setCollapsed] = useState(false);
    
    return(
        <aside
            className={`flex flex-col bg-primary-100 border-r-2 border-primary-200 py-8 h-full place-content-between transition-all duration-300 ${
                collapsed ? "w-24" : "w-80 pl-8"
            }`}
            >            
            <div className="flex flex-col w-full gap-16 items-center">
                <span className={`flex h-10 w-full items-center justify-between ${collapsed ? "px-4" : "pr-8"}`}>
                    <Image src={collapsed ? logoUnieuroMin : logoUnieuro} alt="Logo Unieuro" className={`transition-all duration-300 w-40 cursor-pointer h-10 ${collapsed ? "w-full" : "w-40"}` } onClick={() => setCollapsed(false)}/>
                    {!collapsed && (<PiSidebarSimple size={24} onClick={() => setCollapsed(!collapsed)} className="text-primary-300 cursor-pointer"/>)}
                </span>
                <nav className="flex flex-col w-full">
                    <SidebarButton icon={<IoGridOutline />} label="Dashboard" path="/dashboard"  collapsed={collapsed} />
                    <SidebarButton icon={<IoPersonAddOutline />} label="Novo Aproveitamento" path="/novoAproveitamento" collapsed={collapsed} />
                    <SidebarButton icon={<IoFileTrayFullOutline />} label="Aproveitamentos" path="/aproveitamentos" collapsed={collapsed} />
                    <SidebarButton icon={<PiClockCounterClockwise />} label="Histórico" path="/historico" collapsed={collapsed} />
                </nav>
            </div>
            {!collapsed && (
            <div className="flex items-center gap-4 w-full place-content-between pr-8">
                <div className="flex flex-col ">
                    <h3 className="text-md font-medium">Nome Coordenador</h3>
                    <h4 className="text-xs font-small">nomecoordenador@gmail.com</h4>
                </div>
                <IoChevronDown size={24} className="text-primary-300"/>
            </div>
            )}
        </aside>
    )
}