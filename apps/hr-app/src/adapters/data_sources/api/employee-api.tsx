import {createAxiosInstance} from "@nx/axios-client";

class EmployeeApi {
        constructor(
            private readonly network: ReturnType<typeof createAxiosInstance>
        ){

        }
        getAll = async (): Promise<any> => this.network.get("", {
                headers: {
                        "Content-Type": "application/json",

                },
                withCredentials: true
        }).then(data => data.data)
        postingEmployee = async (data: any): Promise<any> => this.network.post("", data)
        patchEmpoyee = async (id: string, data: any): Promise<any> => this.network.patch(`${id}`, data)
        putEmployee = async (id: string, data: any): Promise<any> => this.network.put(`${id}`, data)
        getbyId = async (id: string): Promise<any> => this.network.get(`${id}`)
        deleteById = async (id: string): Promise<any> => this.network.delete(`${id}`)
}
const employeeApi = new EmployeeApi(
    createAxiosInstance({
        baseURL: process.env.NEXT_PUBLIC_EMPLOYEE_API || "http://localhost:3001/api/employee",
        cacheTTL: 1000 * 60 * 3,
    })
);
export default employeeApi;