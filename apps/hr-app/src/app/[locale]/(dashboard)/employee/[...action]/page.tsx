"use client"
import {use} from "react";
import AppScreen from "@amw/hr-app/adapters/screens";

const EmployeePage = (props: any) => {
    const param: any = use(props.params)
    switch(param.action[0]){
        case "form":
        case "view":
            return <AppScreen.employeeForm disable={param.action[0] == "view"} />
        case "list":
        default:
            return <AppScreen.employeeList />
    }
}
export default EmployeePage