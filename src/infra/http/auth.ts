import { cookies } from "next/headers";

export async function isAuthenticated() {

    const cookieStore = await cookies()

    const token = cookieStore.get("aprovia.token")?.value

    return !!token;

}