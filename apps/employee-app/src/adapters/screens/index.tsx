"use client"

import dynamic from "next/dynamic";

const AppScreen = {
    attendanceMainScreen: dynamic(() => import("@amw/dexa_employee/adapters/screens/attendance-main-screen/views"), {
    }),
    dashboardMainScreen: dynamic(() => import("@amw/dexa_employee/adapters/screens/dashboard-main-screen/views"), {
    }),
    profileForm: dynamic(() => import("@amw/dexa_employee/adapters/screens/profile-form/views"), {
    }),
}
export default AppScreen