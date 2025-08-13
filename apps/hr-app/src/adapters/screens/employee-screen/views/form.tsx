import useEmployeeForm from "@amw/hr-app/adapters/screens/employee-screen/providers/employee-form-provider";
import {Button, Label, TextInput} from "flowbite-react";

const EmployeeForm = (props: any) => {
    const vm = useEmployeeForm()
    return <div className={"w-full flex flex-col gap-4"}>
        <h1>Employee {props.disabled ? "View" : "Form"}</h1>
        <form onSubmit={vm.form.handleSubmit(vm.submitForm, (err: any) => {
            console.error(err)
            console.warn(vm.form.getState())
        })} className={"gap-4 flex flex-col"}>
            <div className="flex flex-col gap-2">
                <Label>
                    First Name
                </Label>
                <TextInput label={"test"} placeholder={"Input First Name"} {...vm.form.register('first_name')} />

            </div>
            <div className="flex flex-col gap-2">
                <Label>
                    Last Name
                </Label>
                <TextInput placeholder={"Input Last Name"} {...vm.form.register('last_name')} />
            </div>
            <div className="flex flex-col gap-2">
                <Label>
                    Email
                </Label>
                <TextInput placeholder={"Input Email"} {...vm.form.register('email')} />
            </div>
            <div className="flex flex-col gap-2">
                <Label>
                    Phone
                </Label>
                <TextInput placeholder={"Input phone"} {...vm.form.register('phone_number')} />
            </div>
            <div className="flex flex-col gap-2">
                <Label>
                    Password
                </Label>
                <TextInput placeholder={"Input Password"} {...vm.form.register('password')} />
            </div>
            {
                !props.disabled &&
                <Button type={"submit"}>
                    Save
                </Button>
            }
        </form>
    </div>
}
export default EmployeeForm