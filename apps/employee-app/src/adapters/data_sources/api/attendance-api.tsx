import {createAxiosInstance} from "@nx/axios-client";
import {getCookie} from "cookies-next";

class AttendanceApi {
    constructor(
        private readonly network: ReturnType<typeof createAxiosInstance>
    ) {

    }
    patchingData = async (data: any): Promise<any> => this.network.patch("", data, {
        withCredentials: true,
        headers: {
            "Authorization":`Bearer ${getCookie('access-token')}`,
        }
    }).catch(err => {
        throw err;
    })
    getData = async (): Promise<any> => this.network.get(``, {
        withCredentials: true,
        headers: {
            "Authorization":`Bearer ${getCookie('access-token')}`,
        },
    }).catch(err => {
        if(err.status == 401){
            window.location.href = "/sign-in"
        }
        throw err;
    })
}
const attendanceApi = new AttendanceApi(
    createAxiosInstance({
        baseURL: process.env.NEXT_PUBLIC_ATTENDANCE_API || "http://localhost:3004/api",

    })
)
export default attendanceApi;