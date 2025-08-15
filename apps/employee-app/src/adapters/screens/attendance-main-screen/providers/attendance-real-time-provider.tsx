import {createContext, PropsWithChildren, useContext, useEffect, useState} from "react";
import {DateTime} from "luxon";
import attendanceApi from "@amw/employee-app/adapters/data_sources/api/attendance-api";
import toast from "react-hot-toast";
export interface AttendanceRealTime {
    submitClockIn: () => void,
    submitClockOut: () => void,
    currentTime: DateTime
}
const AttendanceRealTimeContext = createContext<any>(null)
export const AtteandaceRealTimeProvider = ({ children }: PropsWithChildren) => {
    const [currentTime, setCurrentTime] = useState<DateTime>(DateTime.now())
    useEffect(() => {
        setInterval(() => {
            setCurrentTime(DateTime.now())
        }, 1000 * 60)
    }, []);
    const submitClockIn = () => {
        try {
            const submitClockin = attendanceApi.patchingData({
                type: "masuk"
            })
            toast.promise(
                submitClockin,
                {
                    loading: "Submitting Data",
                    success: (data) => {
                        return "Success Submit Data"
                    },
                    error: (err) => {
                        return `Aww ! ${err.message}`
                    }
                }
            )
            // window.location.reload();

        }catch(e){

        }
    }
    const submitClockOut = () => {
        try {
            const submitClockin = attendanceApi.patchingData({
                type: "keluar"
            })
            toast.promise(
                submitClockin,
                {
                    loading: "Submitting Data",
                    success: (data) => {
                        return "Success Submit Data"
                    },
                    error: (err) => {
                        return `Aww ! ${err.message}`
                    }
                }
            )
            // window.location.reload();
        }catch(e){

        }
    }
    return <AttendanceRealTimeContext.Provider value={{
        currentTime,
        submitClockIn,
        submitClockOut
    }}>
        {
            children
        }
    </AttendanceRealTimeContext.Provider>
}
const useAttendanceRealTime = () => useContext(AttendanceRealTimeContext)
export default useAttendanceRealTime