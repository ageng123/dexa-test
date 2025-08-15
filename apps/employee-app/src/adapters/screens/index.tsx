"use client"

import dynamic from "next/dynamic";

const AppScreen = {
    signIn: dynamic(() => import("@amw/employee-app/adapters/screens/auth-screen/views")),
    attendanceMainScreen: dynamic(() => import("@amw/employee-app/adapters/screens/attendance-main-screen/views"), {
    }),
    dashboardMainScreen: dynamic(() => import("@amw/employee-app/adapters/screens/dashboard-main-screen/views"), {
    }),
    profileForm: dynamic(() => import("@amw/employee-app/adapters/screens/profile-form/views"), {
    }),
    roleList: dynamic(() => import("@amw/employee-app/adapters/screens/role-screen/views")),
    roleForm: dynamic(() => import("@amw/employee-app/adapters/screens/role-screen/views/form")),
}
export default AppScreen