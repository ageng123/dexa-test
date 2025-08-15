"use client"
import {Modal, Button, ModalHeader, ModalBody, ModalFooter} from "flowbite-react"
interface ConfirmModalProps {
    show: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    message?: string;
    confirmText?: string;
    cancelText?: string;
}
const ConfirmModalComponent = ({
                                   show,
                           onClose,
                           onConfirm,
                           title = "Konfirmasi",
                           message = "Apakah Anda yakin?",
                           confirmText = "Ya",
                           cancelText = "Batal",
                       }: ConfirmModalProps) => {
    return <Modal show={show} onClose={onClose}>
        <ModalHeader>{title}</ModalHeader>
        <ModalBody>
            <p>{message}</p>
        </ModalBody>
        <ModalFooter>
            <Button color="gray" onClick={onClose}>
                {cancelText}
            </Button>
            <Button color="red" onClick={onConfirm}>
                {confirmText}
            </Button>
        </ModalFooter>
    </Modal>
}
export default ConfirmModalComponent;