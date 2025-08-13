import {SignInContextProvider} from "@amw/hr-app/adapters/screens/auth-screen/providers/SignInContext";
import SignInFormScreen from "@amw/hr-app/adapters/screens/auth-screen/views/sign-in-form";

const AuthScreen = () => {
    return <SignInContextProvider>
        <SignInFormScreen />
    </SignInContextProvider>
}
export default AuthScreen