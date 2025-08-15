import {ChangeEvent, createContext, PropsWithChildren, useContext, useEffect, useRef, useState} from "react";
import ProfileFormComponents from "@amw/employee-app/adapters/screens/profile-form/components/profile-form-components";
import {useQuery} from "@tanstack/react-query";
import employeeApi from "@amw/employee-app/adapters/data_sources/api/employee-api";
import * as yup from "yup"
import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import fileApi from "@amw/employee-app/adapters/data_sources/api/file-api";
import toast from "react-hot-toast";

const scheme = yup.object().shape({
    first_name: yup.string(),
    last_name: yup.string(),
    email: yup.string().email(),
    phone_number: yup.string(),
    password: yup.string(),
    avatar: yup.string(),
})

const ProfileFormContext = createContext<any>(null)
export const ProfileFormProviders = ({children}:PropsWithChildren) => {
    const id = "1"
    const q = useQuery({
        queryKey: [`${id}`],
        queryFn: employeeApi.detail,
    })
    const form = useForm({
        mode: "all",
        defaultValues: {
            first_name: "",
            last_name: "",
            phone_number: "",
            password: "",
            avatar: "",
            email: ""
        },
        resolver: yupResolver(scheme)
    })
    const fileRef = useRef<HTMLInputElement | null>(null)
    const handleOpenFile = () => {
        fileRef.current?.click()
    }
    const handleFileChange = (evt: ChangeEvent<HTMLInputElement>) => {
        const file = evt.target.files?.[0]
        if(file){
            setPreview(fileToUrl(file))
        }
        form.setValue('avatar', "filled")
        setFile(file)
    }
    const [preview, setPreview] = useState<string>("")
    const [file, setFile] = useState<File | undefined>(undefined)
    const fileToUrl = (file: File) => URL.createObjectURL(file)
    useEffect(() => {
        if(q.isSuccess && q.data?.data?.data != undefined){
            form.reset({
                first_name: q.data?.data?.data?.employee?.first_name,
                last_name: q.data?.data?.data?.employee?.last_name,
                phone_number: q.data?.data?.data?.employee?.phone_number,
                avatar: q.data?.data?.data?.employee?.avatar,
                email: q.data?.data?.data?.email,
            })
            setPreview(`${process.env.NEXT_PUBLIC_OSS}/files/dev/${q.data?.data?.data?.employee?.avatar}`)
        }
    }, [q.isSuccess]);
    const submitForm = async (data: any) => {
        const tmpData = {...data}
        if(data.avatar == "filled"){
            const fileData = new FormData()
            fileData.append("files",file as any)
            const dataFile = await fileApi.upload(fileData)
            tmpData.avatar = dataFile.data.data
        }
        const save = employeeApi.updateProfile(tmpData)
        toast.promise(
            save, {
                loading: "Saving Data",
                success: (dataSaved) => {
                    console.warn(dataSaved.data)
                    setTimeout(() => {
                        window.location.reload()
                    }, 2000)
                    return `Success ! ${dataSaved.data.message}`
                },
                error: (err) => `Aww ! ${err.message}`
            }
        )
    }
    return <ProfileFormContext value={{
        data: q.data,
        form,
        fileRef,
        handleOpenFile,
        handleFileChange,
        preview,
        submitForm,
        file
    }}>
        <ProfileFormComponents />
    </ProfileFormContext>
}
const useProfileForm = () => useContext(ProfileFormContext)
export default useProfileForm