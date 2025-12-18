'use client'
import Image from "next/image"
import estatua from "@/assets/login_estatua_background.svg"
import logo_unieuro from "@/assets/logo_unieuro.svg"
import logoOxygeni from "@/assets/logo_oxygeni_branco.svg"
import backgroundImage from "@/assets/login_background_image.svg"
import { Button } from "@/components/ui/Button"
import { PiInstagramLogo, PiTwitterLogo, PiLinkedinLogo, PiWhatsappLogo, PiEye } from "react-icons/pi";
import { useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { api } from "@/infra/http/api"
import Cookies from "js-cookie"

export default function LoginPage () {
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState ("")
    const [username, setUsername] = useState("")
    const [isLoading, setisLoading] = useState (false)
    const [error, setError] = useState("")
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setisLoading(true);
        setError("");
        try {
            const response = await api.post("/authentication/login", {
                user: username,
                password: password
            });
            const token = response.data.token;
            const tokenName = process.env.NEXT_PUBLIC_TOKEN_NAME as string
            Cookies.set(tokenName, token)
            router.push("/");
        } catch (err) {
            console.error("Login error:", err);
            if (axios.isAxiosError(err)) {
                setError(err.response?.data?.message || "Erro no login. Verifique suas credenciais.");
            } else {
                setError("Erro inesperado. Tente novamente.");
            }
        } finally {
            setisLoading(false);
        }
    }

    return(
        <div className="w-full h-screen flex ">
            <div className="w-full md:w-1/2 bg-primary-500 flex flex-col items-center justify-between relative overflow-clip">
                <div className="z-10 h-full w-full flex flex-col items-center justify-evenly">
                    <div className="text-center max-w-lg">
                        <h1 className="text-2xl text-[24px]! font-bold text-primary-50!">Análise Automatizada de <br/>Aproveitamento de Disciplinas</h1>
                    </div>
                    <div className="w-full max-w-xs lg:max-w-xs 2xl:max-w-lg bg-primary-50 rounded-lg shadow-2xl p-4 lg:p-5 xl:p-6 2xl:p-8 flex flex-col items-center ">
                        <Image
                            src={logo_unieuro}
                            height={30}
                            width={100}
                            alt=""
                            priority
                        />
                        <h1 className="text-3xl text-[32px] text-primary-600  text-center text-brand-text">Login</h1>
                        <p className="text-center text-brand-light text-sm mt-2 mb-6">Digite suas credenciais para acessar!</p>
                        <form className="w-full flex flex-col justify-center gap-4" onSubmit={handleSubmit}>
                            <div className="">
                                <label className="block text-brand-light text-sm mb-1 text-left" htmlFor="username">
                                    Usuário
                                </label>
                                <input
                                    className="shadow-inner appearance-none border border-primary-200 rounded-lg w-full py-3 px-4 text-brand-text leading-tight focus:outline-none focus:border-primary-300"
                                    id="username"
                                    type="text"
                                    placeholder="Digite seu usuário"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                            <div className="relative">
                                <label className="block text-brand-light text-sm mb-1 text-left" htmlFor="password">
                                    Senha
                                </label>
                                <input
                                    className="shadow-inner appearance-none border border-primary-200 rounded-lg w-full py-3 px-4 text-brand-text leading-tight focus:outline-none focus:border-primary-300"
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
                                <PiEye className="h-5 w-5 text-gray-400" />
                                </button>
                            </div>
                            {error && <p className="text-red-500 text-sm">{error}</p>}
                            <div className="flex items-center justify-between">
                                <Button
                                    label={isLoading ? "Entrando..." : "Entrar"}
                                    className="w-full!"
                                    buttonType="submit"
                                    disabled={isLoading}
                                />
                            </div>
                        </form>
                    </div>
                </div>
                <div className="w-full border-b border-gray-300"></div>
                <div className="z-10 text-center w-full my-4 md:my-6 px-4">
                    <div className="flex flex-col md:flex-row justify-center md:justify-between items-center gap-4 md:gap-2 w-full">
                        <div className="flex space-x-4 order-2 md:order-1">
                            <a href="#" className="text-white! hover:opacity-80 transition-opacity"><PiTwitterLogo className="w-5 h-5 md:w-6 md:h-6" /></a>
                            <a href="#" className="text-white! hover:opacity-80 transition-opacity"><PiInstagramLogo className="w-5 h-5 md:w-6 md:h-6" /></a>
                            <a href="#" className="text-white! hover:opacity-80 transition-opacity"><PiLinkedinLogo className="w-5 h-5 md:w-6 md:h-6" /></a>
                            <a href="#" className="text-white! hover:opacity-80 transition-opacity"><PiWhatsappLogo className="w-5 h-5 md:w-6 md:h-6" /></a>
                        </div>
                        <p className="text-[10px] sm:text-xs text-white! order-3 md:order-2">Copyright © 2025 OxygenIDiT.<br className="hidden sm:block"/>Todos os direitos reservados.</p>
                        <div className="order-1 md:order-3">
                            <Image
                                src={logoOxygeni}
                                width={115}
                                height={30}
                                alt=""
                                className="w-[90px] h-auto md:w-[115px]"
                            />
                        </div>
                    </div>
                </div>
                <Image
                className="absolute w-full h-screen left-0 top-0 "
                    src={backgroundImage}
                    alt=""
                />
           </div>
           <div className="hidden md:block lg:flex w-1/2 h-screen relative">
                <Image src={estatua} alt="Logo" fill className="object-cover" />
            </div>
        </div>
    )
}