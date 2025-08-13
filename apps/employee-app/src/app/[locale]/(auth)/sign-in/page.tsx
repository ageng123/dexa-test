import {Button, Card, TextInput} from "flowbite-react";

const SignIn = () => {
    return <div className={"md:min-h-screen w-screen flex flex-row items-center p-4"}>
        <Card className={"max-w-xl w-full max-h-200 mx-auto"}>
            <h1 className={"text-center"}>Employee Sign-In</h1>
            <TextInput placeholder={"Input Your Email"} type={"email"} />
            <TextInput placeholder={"Input Your Password"} type={"password"} />
            <Button>
                Sign In
            </Button>
        </Card>
    </div>
}
export default SignIn;