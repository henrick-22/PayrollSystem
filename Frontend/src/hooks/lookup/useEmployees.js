import { useEffect, useState } from "react";
import { getEmployees } from "@/services/humanresources/employeeService";

function useEmployees() {
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        const loadEmployees = async () => {
            try {
                const response = await getEmployees(1, 10000, "");

                setEmployees(response.data?.data || []);
            } catch (error) {
                console.error("Error loading employees:", error);
                setEmployees([]);
            }
        };

        loadEmployees();
    }, []);

    return employees;
}

export default useEmployees;