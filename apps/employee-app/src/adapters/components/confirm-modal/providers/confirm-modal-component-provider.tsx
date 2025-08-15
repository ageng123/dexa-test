import {createContext, PropsWithChildren, useContext, useState} from "react";
import toast from "react-hot-toast";
export interface ConfirmModalProps {
    show: boolean,
    setShow: (show: boolean) => void,
    confirmAction: (data: any) => any,
    initialRequest: () => void,
    handleConfirm: (...data: any[]) => any,
}
export const ConfirmModalComponentContext  = createContext<any>(null)
export const ConfirmModalProvider = (props: PropsWithChildren) => {
    const [show, setShow] = useState(false)
    const [confirmAction, setOnConfirmAction] = useState<() => void>(() => {});

    const initialRequest = (action: () => void) => {
        setOnConfirmAction(() => action);
        setShow(true);
    };
    const handleConfirm = () => {
        confirmAction()
        toast.success("Berhasil Simpan Data")
        setShow(false);
    }
    return <ConfirmModalComponentContext value={{
        show,
        setShow,
        confirmAction,
        initialRequest,
        handleConfirm
    }}>
        {
            props.children
        }
    </ConfirmModalComponentContext>
}
const useConfirmModal = () => useContext(ConfirmModalComponentContext)
export default useConfirmModal