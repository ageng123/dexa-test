import {
    TodayAttendanceListProvider
} from "@amw/hr-app/adapters/screens/attendance-main-screen/providers/toda-attendance-list-provider";
import TodayAttendanceListComponent
    from "@amw/hr-app/adapters/screens/attendance-main-screen/components/today-attendance-list-component";

const TodayAttendanceListView = () => {
    return <TodayAttendanceListProvider>
        <TodayAttendanceListComponent />
    </TodayAttendanceListProvider>
}
export default TodayAttendanceListView