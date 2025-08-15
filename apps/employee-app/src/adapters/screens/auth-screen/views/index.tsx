import {SignInContextProvider} from "@amw/employee-app/adapters/screens/auth-screen/providers/SignInContext";
import SignInFormScreen from "@amw/employee-app/adapters/screens/auth-screen/views/sign-in-form";

const AuthScreen = () => {
    return <SignInContextProvider>
        <SignInFormScreen />
    </SignInContextProvider>
}
export default AuthScreen