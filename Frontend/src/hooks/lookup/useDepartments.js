import { useEffect, useState } from "react";
import { getDepartments } from "../../services/lookup/departmentLookupService";

function useDepartments() {
    const [departments, setDepartments] = useState([]);

    useEffect(() => {
        const loadDepartments = async () => {
            try {
                const response = await getDepartments();

                const departmentData = response.data?.data || [];

                console.log("Department Data:", departmentData);
                setDepartments(departmentData);
            } catch (error) {
                console.error("Error loading departments:", error);
                setDepartments([]);
            }
        };

        loadDepartments();
    }, []);

    return departments;
}

export default useDepartments;