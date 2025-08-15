import HRISAttendanceLayout from "@amw/employee-app/adapters/layouts/hris_attendance_layout";
import {ReactNode} from "react";
import {Toaster} from "react-hot-toast";
interface LayoutProps {
    children: ReactNode;
    params: any;
}
const DashboardLayout = async (props: LayoutProps) => {
    const param = await props.params
    return <HRISAttendanceLayout locale={param.locale}>
        {
            props.children
        }
        <Toaster />

    </HRISAttendanceLayout>
}
export default DashboardLayout;