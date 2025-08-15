import {Button} from "flowbite-react";
import useAttendanceRealTime
    from "@amw/employee-app/adapters/screens/attendance-main-screen/providers/attendance-real-time-provider";

const AttendanceRealTimeFormComponent = () => {
    const {currentTime, submitClockIn, submitClockOut} = useAttendanceRealTime()
    return <>
        {/* Current Date and Time */}
        <div className="my-10">
            <div
                className={"text-md text-center"}
            >
                {currentTime.setLocale("id").toLocaleString({month: "long", year: "numeric", day: "2-digit"})}
            </div>
            <h1
                className={"text-4xl text-center font-bold"}
            >
                {currentTime.setLocale("id").toLocaleString({hour: "2-digit", hour12: true, minute: "2-digit"})}
            </h1>
        </div>

        {/* Top Buttons */}
        <div style={{display: "flex", gap: "1rem", marginBottom: "1rem"}}>

            <Button
                color={"green"}
                onClick={() => submitClockIn("Clock In")}
                size={"xl"} className={"flex-1"}>
                Clock In
            </Button>
            <Button color={"red"} onClick={() => submitClockOut("Clock Out")} size={"xl"} className={"flex-1"}>
                Clock Out
            </Button>

        </div>
    </>
}
export default AttendanceRealTimeFormComponent