import useProfileForm from "@amw/employee-app/adapters/screens/profile-form/providers/profile-form-providers";
import {Avatar, Button, FileInput, TextInput} from "flowbite-react";

const ProfileFormComponents = () => {
    const vm = useProfileForm()

    return <form onSubmit={vm.form.handleSubmit(vm.submitForm)} className={"grid md:grid-cols-2 gap-3"}>
        <div className="flex flex-col gap-1">
            <label className={"text-sm"} htmlFor="">First Name</label>
            <TextInput placeholder={"Input First Name"} {...vm.form.register("first_name")} />
        </div>
        <div className="flex flex-col gap-1">
            <label className={"text-sm"} htmlFor="">Last Name</label>
            <TextInput placeholder={"Input Last Name"} {...vm.form.register("last_name")}/>
        </div>
        <div className="flex flex-col gap-1">
            <label className={"text-sm"} htmlFor="">Email</label>
            <TextInput placeholder={"Input Email"} {...vm.form.register("email")}/>
        </div>
        <div className="flex flex-col gap-1">
            <label className={"text-sm"} htmlFor="">Phone</label>
            <TextInput placeholder={"Input Phone"} {...vm.form.register("phone_number")}/>
        </div>
        <div className="flex flex-col gap-1">
            <div className="flex flex-row my-2">
                <Avatar img={vm.preview} size={"lg"} rounded/>
            </div>
            <label className={"text-sm"} htmlFor="">Avatar</label>
            <FileInput accept={"image/*"} ref={vm.fileRef} onChange={vm.handleFileChange} onClick={vm.handleOpenFile} placeholder={"Input Avatar"}/>
        </div>
        <div className="flex flex-row md:col-span-2 justify-end gap-3">
            <Button color={"alternative"} type={"button"}>
                Cancel
            </Button>
            <Button type={"submit"}>
                Submit
            </Button>
        </div>
    </form>
}
export default ProfileFormComponents;