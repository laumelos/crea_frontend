import axios from "axios";
import Cookies from "js-cookie"

export const api = axios.create({
    baseURL: "http://omega.ceuma.edu.br:8080/aprovia/api", 

})
api.interceptors.request.use(
    async (config) => {
        const token = Cookies.get("aprovia.token")
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    }
)