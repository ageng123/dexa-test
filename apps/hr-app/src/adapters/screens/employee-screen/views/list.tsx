import {
    Avatar,
    Button,
    ButtonGroup,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeadCell,
    TableRow
} from "flowbite-react";
import useEmployeeList from "@amw/hr-app/adapters/screens/employee-screen/providers/employee-list-provider";

const ListEmployeeScreen = () => {
    const vm = useEmployeeList();
    if(!vm.data.data.success){
        return <div>
            No Data
        </div>
    }
    const renderTable = () => {
        return <Table>
            <TableHead>
                <TableRow>
                    <TableHeadCell>
                        Employee Name
                    </TableHeadCell>
                    <TableHeadCell>
                        Company Email
                    </TableHeadCell>
                    <TableHeadCell>
                        #
                    </TableHeadCell>
                </TableRow>
            </TableHead>
            <TableBody className={"divide-y"}>
                {
                    vm.data.data.success &&
                    vm.data.data.data.map((item: any) => {
                        return <TableRow key={`${item.id}`}>
                            <TableCell className={"flex flex-row items-center gap-2"}>
                                <Avatar img={item.avatar != "null" && item.avatar != null ? `${process.env.NEXT_PUBLIC_OSS}/files/dev/${item.avatar}`: ""} rounded={true} />
                                {
                                    item.last_name + ", " + item.first_name
                                }
                            </TableCell>
                            <TableCell>
                                {
                                    item.user.email
                                }
                            </TableCell>
                            <TableCell className={"w-[100]"}>
                                <ButtonGroup className={"mx-auto"} outline={false} pill={false}>
                                    <Button onClick={() => vm.editEmployeeHandler(item.user.id)}>
                                        Edit
                                    </Button>
                                    <Button>
                                        Hapus
                                    </Button>
                                </ButtonGroup>
                            </TableCell>
                        </TableRow>
                    })
                }
            </TableBody>
        </Table>
    }
    return (
        <div className="w-full flex flex-col gap-4">
            <Button className={"w-fit"} onClick={vm.createNewEmployeeHandler}>
                Tambah Data Karyawan
            </Button>
            {renderTable()}
        </div>
    )
}
export default ListEmployeeScreen