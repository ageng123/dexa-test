import {Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow} from "flowbite-react";
import useTodayAttendanceList
    from "@amw/employee-app/adapters/screens/attendance-main-screen/providers/toda-attendance-list-provider";
import {DateTime} from "luxon";
import {PiCalendarBlankDuotone} from "react-icons/pi";

const TodayAttendanceListComponent = () => {
    const vm = useTodayAttendanceList()
    console.warn(vm?.data?.data?.data?.data)
    const data = vm?.data?.data?.data?.data
    let clockIn: DateTime<any> = DateTime.now()
    let clockOut: DateTime<any> = DateTime.now()
    if(data){
        if(data.clock_in){
            clockIn = DateTime.fromISO(data.clock_in)
        }
        if(data.clock_out){
            clockOut = DateTime.fromISO(data.clock_out)
        }
    }
    return <Table>
        <TableHead>
            <TableRow>
                <TableHeadCell colSpan={2}>
                    Today Attendance's
                </TableHeadCell>
            </TableRow>
        </TableHead>
        <TableBody>
            {
                data?.clock_out == undefined &&
                data?.clock_in == undefined &&
                <TableRow>
                    <TableCell colSpan={2} className={"text-center"}>
                        <PiCalendarBlankDuotone className={"w-12 h-12 mx-auto my-4"} />
                        No Attendance History Can Be Found !
                    </TableCell>

                </TableRow>
            }
            {
                data &&
                data.clock_in &&
                <TableRow>
                    <TableCell className={"w-[120] md:w-[80%]"}>
                        <h5 className={"font-bold md:text-xl"}>
                            Clock In
                        </h5>
                    </TableCell>
                    <TableCell>
                        <div className="flex flex-col gap-2">
                            <p className={"text-center text-xs md:text-md"}>
                                {
                                    clockIn.setLocale("id").toLocaleString({
                                        month: "long",
                                        year: "numeric",
                                        day: "2-digit",
                                    })
                                }
                            </p>
                            <p className={"font-bold text-lg text-center"}>
                                {
                                    clockIn.setLocale("id").toLocaleString({
                                        minute: "2-digit",
                                        hour: "2-digit",
                                        hour12: true,
                                    })
                                }
                            </p>
                        </div>
                    </TableCell>
                </TableRow>
            }
            {
                data &&
                data.clock_out &&
                <TableRow>
                    <TableCell className={"w-[120] md:w-[80%]"}>
                        <h5 className={"font-bold md:text-xl"}>
                            Clock Out
                        </h5>
                    </TableCell>
                    <TableCell>
                        <div className="flex flex-col gap-2">
                            <p className={"text-center text-xs md:text-md"}>
                                {
                                    clockOut.setLocale("id").toLocaleString({
                                        month: "long",
                                        year: "numeric",
                                        day: "2-digit",
                                    })
                                }
                            </p>
                            <p className={"font-bold text-lg text-center"}>
                                {
                                    clockOut.setLocale("id").toLocaleString({
                                        minute: "2-digit",
                                        hour: "2-digit",
                                        hour12: true,
                                    })
                                }
                            </p>
                        </div>
                    </TableCell>
                </TableRow>
            }
        </TableBody>
    </Table>
}
export default TodayAttendanceListComponent