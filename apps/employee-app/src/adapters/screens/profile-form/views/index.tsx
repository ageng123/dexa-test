import {ProfileFormProviders} from "@amw/employee-app/adapters/screens/profile-form/providers/profile-form-providers";

const ProfileFormScreen = () => {
    return <div className={"flex flex-col gap-3"}>
        <h1>Profile Form</h1>
        <ProfileFormProviders />
    </div>
}
export default ProfileFormScreen