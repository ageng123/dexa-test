import {createAxiosInstance} from "@nx/axios-client";
import {getCookie} from "cookies-next";

class FileApi {
    constructor(
        private readonly file: ReturnType<typeof createAxiosInstance>
    ) {
    }
    upload = (data: any): Promise<any> => this.file.post("files", data, {
        withCredentials: true,
        headers: {
            Authorization: `Bearer ${getCookie('access-token')}`,
            "Content-Type": "multipart/form-data",
        }
    })
}
const fileApi = new FileApi(
    createAxiosInstance({
        baseURL: process.env.NEXT_PUBLIC_OSS || "http://localhost:3001/api/file",
    })
)
export default fileApi