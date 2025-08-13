"use client"

import {
    EmployeeListContectProvider
} from "@amw/hr-app/adapters/screens/employee-screen/providers/employee-list-provider";
import ListEmployeeScreen from "@amw/hr-app/adapters/screens/employee-screen/views/list";

const EmployeeScreen = () => {
    return <EmployeeListContectProvider>
        <ListEmployeeScreen />
    </EmployeeListContectProvider>
}
export default EmployeeScreen