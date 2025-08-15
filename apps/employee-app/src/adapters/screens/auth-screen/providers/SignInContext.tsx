import {createContext, PropsWithChildren, useContext, useEffect, useState} from "react";
import * as yup from "yup";
import {useForm, UseFormReturn} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import authApi from "@amw/employee-app/adapters/data_sources/api/auth-api";
import {useDeleteCookie, useGetCookie, useHasCookie, useSetCookie} from "cookies-next";
import {useParams, useRouter} from "next/navigation";
interface SignInContextProps {
    password: any,
    setPassword: (u: any) => void,
    submitForm: (u: any) => void,
    form: UseFormReturn<any>
}
const formScheme = yup.object().shape({
    username: yup.string().email(),
    password: yup.string()
})
const SignInContext = createContext<SignInContextProps | any>(null)
export const SignInContextProvider = (props: PropsWithChildren) => {
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const setCookie = useSetCookie()
    const getCookie = useGetCookie()
    const hasCookie = useHasCookie()
    const deleteCookie = useDeleteCookie()
    const route = useRouter();
    const params = useParams()
    const form = useForm({
        defaultValues: {
            username: "",
            password: ""
        },
        mode: "all",
        resolver: yupResolver(formScheme)
    })
    const redirectToMain = () => route.push(`/${params.locale}/dashboard/main`)
    const submitForm = async (data:any) => {
        console.warn(data)
        try {
            const login = await authApi.login(data).catch(e => {
                throw new Error(e.message)
            });
            if(hasCookie("access-token")){
                deleteCookie("access-token")
            }
            setCookie("access-token", login.data.access_token, {
                maxAge: 1000 * 60 * 60 * 10,
            });
            redirectToMain()
        }catch(err){
            console.error(err);
        }
    }
    useEffect(() => {
        if(getCookie("access-token")){
            redirectToMain()
        }
    }, [])
    return <SignInContext.Provider value={{showPassword, setShowPassword, submitForm, form}}>
        {props.children}
    </SignInContext.Provider>
}
export const useSignIn = () => useContext(SignInContext)
