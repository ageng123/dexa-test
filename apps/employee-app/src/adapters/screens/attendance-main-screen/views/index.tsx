"use client";
import AttendanceRealtimeForm
    from "@amw/employee-app/adapters/screens/attendance-main-screen/views/attendance-real-time-form";
import TodayAttendanceListView
    from "@amw/employee-app/adapters/screens/attendance-main-screen/views/today-attendance-list-view";


const AttendanceMainScreen = () => {
    // Update current time every second

    return (
        <div>

            <AttendanceRealtimeForm />

            {/* Attendance History */}
            <TodayAttendanceListView />
        </div>
    );
};

export default AttendanceMainScreen;
