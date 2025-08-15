import {Button, Card, TextInput} from "flowbite-react";
import {useSignIn} from "@amw/employee-app/adapters/screens/auth-screen/providers/SignInContext";
import {BsEye, BsEyeSlash} from "react-icons/bs";

const SignInFormScreen = () => {
    const vm = useSignIn();
    return <div className={"md:min-h-screen w-screen flex flex-row items-center p-4"}>
        <Card className={"max-w-xl w-full max-h-200 mx-auto"}>
            <form  className={"w-full flex flex-col gap-4"} onSubmit={vm.form.handleSubmit(vm.submitForm)}>
                <h1 className={"text-center"}>HR Sign-In</h1>
                <TextInput placeholder={"Input Your Email"} type={"email"} {
                    ...vm.form.register("username")
                }/>
                <div className="flex flex-row items-center gap-2">
                    <TextInput
                        placeholder="Input Your Password"
                        type={vm.showPassword ? "text" : "password"}
                        className={"flex-1"}
                        {
                            ...vm.form.register("password")
                        }
                    />
                    <Button
                        type="button"
                        color={"alternative"}
                        onClick={() => vm.setShowPassword(!vm.showPassword)}

                        className="focus:outline-none border-none cursor-pointer z-20"
                    >
                        {vm.showPassword ? (
                            <BsEyeSlash className="h-5 w-5 text-gray-500"/>
                        ) : (
                            <BsEye className="h-5 w-5 text-gray-500"/>
                        )}
                    </Button>
                </div>
                <Button type={"submit"}>
                    Sign In
                </Button>
            </form>

        </Card>
    </div>
}
export default SignInFormScreen