import {
    AtteandaceRealTimeProvider
} from "@amw/hr-app/adapters/screens/attendance-main-screen/providers/attendance-real-time-provider";
import AttendanceRealTimeFormComponent
    from "@amw/hr-app/adapters/screens/attendance-main-screen/components/attendance-real-time-form-component";

const AttendanceRealtimeForm = () => {
    return <AtteandaceRealTimeProvider>
        <AttendanceRealTimeFormComponent />
    </AtteandaceRealTimeProvider>
}
export default AttendanceRealtimeForm