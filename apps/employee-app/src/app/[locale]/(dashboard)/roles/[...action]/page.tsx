"use client"
import AppScreen from "@amw/employee-app/adapters/screens";
import {use} from "react";

const RolesPage = (props: any) => {
    const param : any = use(props.params)
    switch(param.action[0]){
        case "view":
        case "form":
            return <AppScreen.roleForm disable={param.action[0] == "view"} />
        case "list":
        default:
            return <AppScreen.roleList />
    }

}
export default RolesPage;