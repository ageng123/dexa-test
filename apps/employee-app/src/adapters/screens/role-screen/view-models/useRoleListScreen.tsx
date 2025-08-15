import {useQuery} from "@tanstack/react-query";
import employeeApi from "@amw/employee-app/adapters/data_sources/api/employee-api";

const useRoleListScreen = () => {
    const data = useQuery({queryKey: ["1"], queryFn: employeeApi.getAll})
    return {
        data
    }
}
export default useRoleListScreen