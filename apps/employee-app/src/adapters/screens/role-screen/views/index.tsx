"use client"
import {Table, TableBody, TableHead, TableHeadCell, TableRow} from "flowbite-react";
import useRoleListScreen from "@amw/employee-app/adapters/screens/role-screen/view-models/useRoleListScreen";

const RoleListScreen = () => {
    const vm = useRoleListScreen()
    console.warn(vm.data.data);
    return <div>
        <Table>
            <TableHead>
                <TableRow>
                    <TableHeadCell>
                        Role Name
                    </TableHeadCell>
                    <TableHeadCell>
                        #
                    </TableHeadCell>
                </TableRow>
            </TableHead>
            <TableBody>

            </TableBody>
        </Table>
    </div>
}
export default RoleListScreen