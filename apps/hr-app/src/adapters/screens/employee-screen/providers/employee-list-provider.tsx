import {createContext, PropsWithChildren, useContext, useState} from "react";
import {useQuery, useQueryClient, UseQueryResult} from "@tanstack/react-query";
import employeeApi from "@amw/hr-app/adapters/data_sources/api/employee-api";
import {useRouter} from "next/navigation";
import toast from "react-hot-toast";
export interface EmployeeListProviderProps {
    data: UseQueryResult,
    createNewEmployeeHandler: () => void,
    editEmployeeHandler: (id: string) => void,
    confirmDelete: (id: string) => void,
    onDeleteHandler: () => void,
    deleteAction: any
}
const EmployeeListContext = createContext<EmployeeListProviderProps | any>(null)

export const EmployeeListContectProvider = (props: PropsWithChildren) => {
    const {data} = useQuery({
        queryKey: ["1"],
        queryFn: employeeApi.getAll,
    })
    const router = useRouter()
    const qClient = useQueryClient()
    const tmpData = {
       data: data?.success && data?.data?.data != undefined ? data?.data : {
           success:false
       }
    }
    const [showModal, setShowModal] = useState(false);
    const [deleteAction, setDeleteAction] = useState<() => void>(() => {});
    const confirmDelete = (id: string, onConfirm?: any) => {
        setShowModal(!showModal)
        setDeleteAction(() => onConfirm || (() => {}))

        // confirmModal.initialRequest(
        //     () => alert("success !")
        // )
    }
    const createNewEmployeeHandler = () => {
        router.push("/employee/form/create")
    }
    const editEmployeeHandler = (id: string) => {
        router.push(`/employee/form/${id}`)
    }

    const onDeleteHandler = (id: string) => {
        setShowModal(false)
        try {
            const process = employeeApi.deleteById(id)
            toast.promise(
                process, {
                    loading: "Waiting for Deletion ...",
                    success: (data) => {
                        return `${data?.data?.message ?? "Success"} !`
                    },
                    error: (err) => {
                        return `Aww ! ${err.message}`
                    }
                }
            )
            qClient.invalidateQueries({
                queryKey: ["1"]
            })
            router.refresh()
        }catch(err: any){
            qClient.invalidateQueries()
        }
    }
    return <EmployeeListContext.Provider value={{
        data: tmpData,
        createNewEmployeeHandler,
        onDeleteHandler,
        editEmployeeHandler, showModal,
        deleteAction,
    confirmDelete}}>
        {
            props.children
        }
    </EmployeeListContext.Provider>
}
const useEmployeeList = () => useContext(EmployeeListContext);

export default useEmployeeList
