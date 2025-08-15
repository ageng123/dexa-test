import {createAxiosInstance} from "@nx/axios-client";

class AuthApi {
        constructor(
            private readonly network: ReturnType<typeof createAxiosInstance>
        ){

        }
        login = (data: any): Promise<any> => this.network.post("/sign-in", data)
}
const authApi = new AuthApi(
    createAxiosInstance({
        baseURL: process.env.NEXT_PUBLIC_AUTH_API || "http://localhost:3001/api/role",
        cacheTTL: 1000 * 60 * 3,
    })
);
export default authApi;