
import ky  from "ky"
import type { CookiesFn } from "cookies-next/server"
import cookiesNext from "cookies-next"

export const kyApi = ky.create({
    prefixUrl: "http://omega.ceuma.edu.br:8080/aprovia/api",
    hooks: {
        beforeRequest: [
            async (request) => {
                let cookieStore: CookiesFn | undefined

                if(typeof window === "undefined"){ 
                    const { cookies: serverCookies } = await import("next/headers")

                    cookieStore = serverCookies
                }

                const token = await cookiesNext.getCookie(process.env.NEXT_PUBLIC_TOKEN_NAME!, {
                    cookies: cookieStore
                })

                if(token) {
                    request.headers.set("Authorization", `Bearer ${token}`)
                }
            }
        ]
    }
})