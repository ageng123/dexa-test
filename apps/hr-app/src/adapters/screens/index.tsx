"use client"

import dynamic from "next/dynamic";

const AppScreen = {
    signIn: dynamic(() => import("@amw/hr-app/adapters/screens/auth-screen/views")),
    attendanceMainScreen: dynamic(() => import("@amw/hr-app/adapters/screens/attendance-main-screen/views"), {
    }),
    dashboardMainScreen: dynamic(() => import("@amw/hr-app/adapters/screens/dashboard-main-screen/views"), {
    }),
    profileForm: dynamic(() => import("@amw/hr-app/adapters/screens/profile-form/views"), {
    }),
    roleList: dynamic(() => import("@amw/hr-app/adapters/screens/role-screen/views")),
    roleForm: dynamic(() => import("@amw/hr-app/adapters/screens/role-screen/views/form")),
    employeeList: dynamic(() => import("@amw/hr-app/adapters/screens/employee-screen/views/index")),
    employeeForm: dynamic(() => import("@amw/hr-app/adapters/screens/employee-screen/views/form-index"))
}
export default AppScreen