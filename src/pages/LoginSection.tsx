// 'use client'
// import Image from "next/image"
// import estatua from "@/assets/login_estatua_background.svg"
// import logo_unieuro from "@/assets/logo_unieuro.svg"
// import logoOxygeni from "@/assets/logo_oxygeni_branco.svg"
// import { Button } from "@/components/ui/Button"
// import { InstagramLogo,TwitterLogo, LinkedinLogo, WhatsappLogo, Eye } from "phosphor-react";
// import { useState } from "react"
// import { useRouter } from "next/navigation"

// export default function LoginPage () {
//     const [showPassword, setShowPassword] = useState(false);
//     const [password, setPassword] = useState ("")
//     const [isLoading, setisLoading] = useState (false)
//     const router = useRouter();

//     return(
//         <div className="w-full h-screen flex ">
//             <div className="w-1/2 bg-blue-500  flex flex-col items-center justify-between">
                
//                 <div className="z-10 h-full w-full flex flex-col items-center justify-evenly">
//                     <div className="text-center max-w-lg">
//                         <h1 className="text-2xl text-[24px]! font-bold text-white!">Análise Automatizada de <br/>Aproveitamento de Disciplinas</h1>
//                     </div>
//                     <div className="w-full max-w-xs lg:max-w-xs bg-white rounded-lg shadow-2xl p-4 lg:p-5 flex flex-col items-center ">
//                         <Image
//                             src={logo_unieuro}
//                             height={30}
//                             width={100}
//                             alt=""
//                             priority
//                         />
//                         <h1 className="text-3xl text-[32px] text-black  text-center text-brand-text">Login</h1>
//                         <p className="text-center text-brand-light text-sm mt-2 mb-6">Digite suas credenciais para acessar!</p>
//                         <form className="w-full flex flex-col justify-center gap-4">
//                             <div className="">
//                                 <label className="block text-brand-light text-sm mb-1 text-left" htmlFor="username">
//                                     Usuário
//                                 </label>
//                                 <input
//                                     className="shadow-inner appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-brand-text leading-tight focus:outline-none focus:border-gray-400 bg-gray-50"
//                                     id="username"
//                                     type="text"
//                                     placeholder="Digite seu usuário"
//                                 />
//                             </div>
//                             <div className="relative">
//                                 <label className="block text-brand-light text-sm mb-1 text-left" htmlFor="password">
//                                     Senha
//                                 </label>
//                                 <input
//                                     className="shadow-inner appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-brand-text leading-tight focus:outline-none focus:border-gray-400 bg-gray-50"
//                                     id="password"
//                                     type={showPassword ? "text" : "password"}
//                                     placeholder="Digite sua senha"
//                                     value={password}
//                                     onChange={(e) => setPassword(e.target.value)}
//                                     disabled={isLoading}
//                                 />
//                                 <button
//                                     type="button"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                     className="absolute inset-y-0 right-0 top-7 pr-3 flex items-center text-sm leading-5 "
//                                 >
//                                 <Eye className="h-5 w-5 text-gray-400" />
//                                 </button>
//                             </div>
//                             <div className="flex items-center justify-between">
//                                 <Button
//                                     label="Entrar"
//                                     className="w-full"
                                    
//                                     onClick={() => {
//                                         alert("clicou")
//                                         router.push("/approval")
//                                     }}
//                                 />
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//                 <div className="w-full border-b border-gray-300"></div>
//                 <div className="z-10 text-center w-full my-6">
//                     <div className="flex justify-between items-center justify-evenly w-full">
//                         <div className="flex space-x-4">
//                             <a href="#" className="text-white!"><TwitterLogo className="w-5 h-5" /></a>
//                             <a href="#" className="text-white!"><InstagramLogo className="w-5 h-5" /></a>
//                             <a href="#" className="text-white!"><LinkedinLogo className="w-5 h-5" /></a>
//                             <a href="#" className="text-white!"><WhatsappLogo className="w-5 h-5" /></a>
//                         </div>
//                         <p className="text-xs text-white!">Copyright © 2025 OxygenIDiT.<br/>Todos os direitos reservados.</p>
//                         <Image
//                             src={logoOxygeni}
//                             width={115}
//                             height={30}
//                             alt=""
//                         />
//                     </div>
//                 </div>

//            </div>


//            <div className="w-1/2 h-screen flex relative">
//                 <Image 
//                     src={estatua}
//                     alt="Logo"
//                     fill
//                     className="object-cover"
//                 />     
//            </div>
//         </div>
//     )
// }






'use client'
import Image from "next/image"
import estatua from "@/assets/login_estatua_background.svg"
import logo_unieuro from "@/assets/logo_unieuro.svg"
import logoOxygeni from "@/assets/logo_oxygeni_branco.svg"
import { Button } from "@/components/ui/Button"
import { InstagramLogo,TwitterLogo, LinkedinLogo, WhatsappLogo, Eye } from "phosphor-react";
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage () {
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState ("")
    const [isLoading, setisLoading] = useState (false)
    const router = useRouter();

    return(
        <div className="w-full h-screen flex ">
            <div className="w-1/2 bg-blue-500  flex flex-col items-center justify-between">
                
                <div className="z-10 h-full w-full flex flex-col items-center justify-evenly">
                    <div className="text-center max-w-lg">
                        <h1 className="text-2xl text-[24px]! font-bold text-white!">Análise Automatizada de <br/>Aproveitamento de Disciplinas</h1>
                    </div>
                    <div className="w-full max-w-xs lg:max-w-xs 2xl:max-w-lg bg-white rounded-lg shadow-2xl p-4 lg:p-5 xl:p-6 2xl:p-8 flex flex-col items-center ">
                        <Image
                            src={logo_unieuro}
                            height={30}
                            width={100}
                            alt=""
                            priority
                        />
                        <h1 className="text-3xl text-[32px] text-black  text-center text-brand-text">Login</h1>
                        <p className="text-center text-brand-light text-sm mt-2 mb-6">Digite suas credenciais para acessar!</p>
                        <form className="w-full flex flex-col justify-center gap-4">
                            <div className="">
                                <label className="block text-brand-light text-sm mb-1 text-left" htmlFor="username">
                                    Usuário
                                </label>
                                <input
                                    className="shadow-inner appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-brand-text leading-tight focus:outline-none focus:border-gray-400 bg-gray-50"
                                    id="username"
                                    type="text"
                                    placeholder="Digite seu usuário"
                                />
                            </div>
                            <div className="relative">
                                <label className="block text-brand-light text-sm mb-1 text-left" htmlFor="password">
                                    Senha
                                </label>
                                <input
                                    className="shadow-inner appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-brand-text leading-tight focus:outline-none focus:border-gray-400 bg-gray-50"
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Digite sua senha"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={isLoading}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 top-7 pr-3 flex items-center text-sm leading-5 "
                                >
                                <Eye className="h-5 w-5 text-gray-400" />
                                </button>
                            </div>
                            <div className="flex items-center justify-between">
                                <Button
                                    label="Entrar"
                                    className="w-full"
                                    
                                    onClick={() => {
                                        alert("clicou")
                                        router.push("/approval")
                                    }}
                                />
                            </div>
                        </form>
                    </div>
                </div>
                <div className="w-full border-b border-gray-300"></div>
                <div className="z-10 text-center w-full my-6">
                    <div className="flex justify-between items-center justify-evenly w-full">
                        <div className="flex space-x-4">
                            <a href="#" className="text-white!"><TwitterLogo className="w-5 h-5" /></a>
                            <a href="#" className="text-white!"><InstagramLogo className="w-5 h-5" /></a>
                            <a href="#" className="text-white!"><LinkedinLogo className="w-5 h-5" /></a>
                            <a href="#" className="text-white!"><WhatsappLogo className="w-5 h-5" /></a>
                        </div>
                        <p className="text-xs text-white!">Copyright © 2025 OxygenIDiT.<br/>Todos os direitos reservados.</p>
                        <Image
                            src={logoOxygeni}
                            width={115}
                            height={30}
                            alt=""
                        />
                    </div>
                </div>

           </div>


           <div className="w-1/2 h-screen flex relative">
                <Image 
                    src={estatua}
                    alt="Logo"
                    fill
                    className="object-cover"
                />     
           </div>
        </div>
    )
}