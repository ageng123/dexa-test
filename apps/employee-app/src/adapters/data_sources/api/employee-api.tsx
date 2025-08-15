import {createAxiosInstance} from "@nx/axios-client";
import {getCookie} from "cookies-next";

class EmployeeApi {
        constructor(
            private readonly network: ReturnType<typeof createAxiosInstance>
        ){

        }
        getAll = async (): Promise<any> => this.network.get("", {
                headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${getCookie("access_token")}`

                },
                withCredentials: true
        }).then(data => data.data)
        postingEmployee = async (data: any): Promise<any> => this.network.post("", data).catch(err => {
                if(err.status == 401){
                        window.location.href = "/sign-in"
                }
                throw err;
        })
        patchEmpoyee = async (id: string, data: any): Promise<any> => this.network.patch(`${id}`, data).catch(err => {
                if(err.status == 401){
                        window.location.href = "/sign-in"
                }
                throw err;
        })
        putEmployee = async (id: string, data: any): Promise<any> => this.network.put(`${id}`, data).catch(err => {
                if(err.status == 401){
                        window.location.href = "/sign-in"
                }
                throw err;
        })
        getbyId = async (id: string): Promise<any> => this.network.get(`${id}`).catch(err => {
                if(err.status == 401){
                        window.location.href = "/sign-in"
                }
                throw err;
        })
        deleteById = async (id: string): Promise<any> => this.network.delete(`${id}`).catch(err => {
                if(err.status == 401){
                        window.location.href = "/sign-in"
                }
                throw err;
        })
        detail = async (): Promise<any> => this.network.get(`self`, {
                headers: {"Authorization" : `Bearer ${getCookie('access-token')}`
                }
        }).catch(err => {
                if(err.status == 401){
                        window.location.href = "/sign-in"
                }
                throw err;
        })
        updateProfile = async (data: any): Promise<any> => this.network.patch(`self`,data, {
                headers: {
                        "Authorization" : `Bearer ${getCookie('access-token')}`,
                }
        }).catch(err => {
                if(err.status == 401){
                        window.location.href = "/sign-in"
                }
                throw err;
        })
}
const employeeApi = new EmployeeApi(
    createAxiosInstance({
        baseURL: process.env.NEXT_PUBLIC_EMPLOYEE_API || "http://localhost:3001/api/employee",
        cacheTTL: 1000 * 60 * 3,
    })
);
export default employeeApi;