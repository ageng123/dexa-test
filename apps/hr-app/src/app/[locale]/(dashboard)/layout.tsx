import HRISAttendanceLayout from "@amw/hr-app/adapters/layouts/hris_attendance_layout";
import {PropsWithChildren, ReactNode} from "react";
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
    </HRISAttendanceLayout>
}
export default DashboardLayout;