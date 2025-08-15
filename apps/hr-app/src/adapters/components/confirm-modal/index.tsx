import {
    ConfirmModalProvider
} from "@amw/hr-app/adapters/components/confirm-modal/providers/confirm-modal-component-provider";
import ConfirmModalComponent from "@amw/hr-app/adapters/components/confirm-modal/views/confirm-modal-component";

const ConfirmModal = (props: any) => {
    return <ConfirmModalProvider>
        <ConfirmModalComponent {...props} />
    </ConfirmModalProvider>
}
export default ConfirmModal