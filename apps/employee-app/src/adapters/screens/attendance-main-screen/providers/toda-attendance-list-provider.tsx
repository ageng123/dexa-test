import {createContext, PropsWithChildren, useContext} from "react";
import {useQuery} from "@tanstack/react-query";
import attendanceApi from "@amw/employee-app/adapters/data_sources/api/attendance-api";
import {DateTime} from "luxon";
interface TodayAttendanceListProps {
    data: any
}
const TodayAttendanceListContext = createContext<TodayAttendanceListProps | any>(null)
export const TodayAttendanceListProvider = (props:  PropsWithChildren) => {
    const query = useQuery({
        queryKey: [`today-attendance-${DateTime.now().toISOTime()}`],
        queryFn: attendanceApi.getData
    })
    return <TodayAttendanceListContext.Provider value={{
        data: query.data
    }}>
        {
            props.children
        }
    </TodayAttendanceListContext.Provider>
}
const useTodayAttendanceList = () => useContext(TodayAttendanceListContext)
export default useTodayAttendanceList
