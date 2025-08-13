import {
    EmployeeFormContextProvider
} from "@amw/hr-app/adapters/screens/employee-screen/providers/employee-form-provider";
import EmployeeForm from "@amw/hr-app/adapters/screens/employee-screen/views/form";

const FormIndex = ({disable}:{disable: boolean}) => <EmployeeFormContextProvider>
    <EmployeeForm disable={disable} />
</EmployeeFormContextProvider>
export default FormIndex