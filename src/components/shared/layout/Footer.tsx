import Image from "next/image";
import logoOxyegni from "@/assets/logo_oxygeni.svg";
import { IoLogoInstagram, IoLogoLinkedin, IoLogoWhatsapp, IoMail } from "react-icons/io5";

export default function Sidebar(){
    return(
        <div className="flex flex-col md:flex-row items-center place-content-between bg-primary-50 border-t-2 border-primary-200 gap-8  h-32 px-16 py-4 md:py-8">
            <div className="flex items-center gap-4">
                <a  href="https://www.instagram.com/oxygenihub/" target="_blank"><IoLogoInstagram size={24} className="text-primary-600"/></a>
                <a  href="https://www.linkedin.com/company/oxygeni/posts/?feedView=all" target="_blank"><IoLogoLinkedin size={24} className="text-primary-600"/></a>
                <a  href="#" target="_blank"><IoLogoWhatsapp size={24} className="text-primary-600"/></a>
                <a  href="#" target="_blank"><IoMail size={24} className="text-primary-600"/></a>
            </div>
            <small className="hidden lg:block">Copyright © 2025 OxygeniDIT. <br></br> Todos os direitos reservados</small>
            <Image src={logoOxyegni} alt="Logo Oxygeni" className="h-24"/>
        </div>
    )
}