import {createContext, PropsWithChildren, useContext} from "react";
import {useQuery, UseQueryResult} from "@tanstack/react-query";
import employeeApi from "@amw/hr-app/adapters/data_sources/api/employee-api";
import {useRouter} from "next/navigation";
export interface EmployeeListProviderProps {
    data: UseQueryResult,
    createNewEmployeeHandler: () => void,
    editEmployeeHandler: (id: string) => void,
}
const EmployeeListContext = createContext<EmployeeListProviderProps | any>(null)

export const EmployeeListContectProvider = (props: PropsWithChildren) => {
    const {data} = useQuery({
        queryKey: ["1"],
        queryFn: employeeApi.getAll,
    })
    const router = useRouter()
    const tmpData = {
       data: data?.success && data?.data?.data != undefined ? data?.data : {
           success:false
       }
    }
    const createNewEmployeeHandler = () => {
        router.push("/employee/form/create")
    }
    const editEmployeeHandler = (id: string) => {
        router.push(`/employee/form/${id}`)
    }
    return <EmployeeListContext.Provider value={{data: tmpData, createNewEmployeeHandler, editEmployeeHandler}}>
        {
            props.children
        }
    </EmployeeListContext.Provider>
}
const useEmployeeList = () => useContext(EmployeeListContext);

export default useEmployeeList
