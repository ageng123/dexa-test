import {createAxiosInstance} from "@nx/axios-client";

class RoleApi {
        constructor(
            private readonly network: ReturnType<typeof createAxiosInstance>
        ){

        }
        getAll = async (): Promise<any> => this.network.get("", {
                headers: {
                        "Content-Type": "application/json"
                }
        })
        postingRole = async (): Promise<any> => this.network.post("", {

        })
        patchRole = async (id: string): Promise<any> => this.network.patch(`${id}`)
        getbyId = async (id: string): Promise<any> => this.network.get(`${id}`)
        deleteById = async (id: string): Promise<any> => this.network.delete(`${id}`)
}
const roleApi = new RoleApi(
    createAxiosInstance({
        baseURL: process.env.NEXT_PUBLIC_EMPLOYEE_API || "http://localhost:3001/api/role",
        cacheTTL: 1000 * 60 * 3,
    })
);
export default roleApi;