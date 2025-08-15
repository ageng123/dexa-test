import {createContext, PropsWithChildren, useContext, useEffect, useState} from "react";
import * as yup from "yup";
import {useForm, UseFormReturn} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import {useQuery, useQueryClient, UseQueryResult} from "@tanstack/react-query";
import employeeApi from "@amw/hr-app/adapters/data_sources/api/employee-api";
import {useParams, useRouter} from "next/navigation";
import toast from "react-hot-toast";

const formSchemeAdd = yup.object().shape({
    email: yup.string().email().required(),
    password: yup.string().required(),
    first_name: yup.string().required(),
    last_name: yup.string().required(),
    phone_number: yup.string().required()
})
const formSchemeEdit = yup.object().shape({
    email: yup.string().email().required(),
    password: yup.string(),
    first_name: yup.string().required(),
    last_name: yup.string().required(),
    phone_number: yup.string().required()
})
interface EmployeeFormContextProps {
    form: UseFormReturn<any>,
    id: string | null,
    setId: (u: string) => void,
    data: UseQueryResult,
    submitForm: (data: any) => void
}
const EmployeeFormContext = createContext<EmployeeFormContextProps | any>(null)
export const EmployeeFormContextProvider = (props: PropsWithChildren) => {
    const [id, setId] = useState<string | null>(null)
    const queryClient = useQueryClient()
    const {data}: any = useQuery({
        queryKey: ["employee",id],
        queryFn: () => employeeApi.getbyId(`${id}`),
        enabled: !!id,
        staleTime: 1,
        cacheTime: 0

    } as any)
    const form = useForm({
        mode: "all",
        defaultValues: {
            email: "",
            password: "",
            first_name: "",
            last_name: "",
            phone_number: ""
        },
        resolver: yupResolver(id == null ? formSchemeAdd : formSchemeEdit),
    })
    const param: any = useParams();
    const router = useRouter()

    useEffect(() => {
        queryClient.invalidateQueries()

        if(typeof window !== undefined){
            if(param?.action[1] != undefined && param.action[1] != 'create'){
                setId(param.action[1])
            }
        }

    }, [])
    useEffect(() => {

        if(data?.status != undefined && data?.status == 200){
            let formData = data.data.data;
            form.reset({
                email: formData.email,
                first_name: formData?.employee?.first_name,
                last_name: formData?.employee.last_name,
                phone_number: formData?.employee.phone_number,
            })
        }
    }, [data]);
    const submitForm = async (data: any) => {
        try {
            let dataSaved: any;
            if(id == null){
                dataSaved = await employeeApi.postingEmployee(data);
            }else {
                if(data.password == ""){
                    delete data.password;
                }
                dataSaved = await employeeApi.putEmployee(id, data)
            }
            console.warn(dataSaved)
            toast.success(dataSaved.data.message, {
                duration: 2000,
                position: "top-right",
            })
            router.push(`/${param.locale}/employee/list`)
        }catch(err: any){
            console.error(err)
            toast.error(err.message, {
                duration: 2000,
            })
        }
    }
    return <EmployeeFormContext value={{
        form,
        id,
        setId,
        data,
        submitForm
    }}>
        {
            props.children
        }
    </EmployeeFormContext>
}
const useEmployeeForm = () => useContext(EmployeeFormContext)
export default useEmployeeForm