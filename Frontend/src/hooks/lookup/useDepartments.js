import { useEffect, useState } from "react";
import { getDepartments } from "@/services/humanresources/departmentService";

function useDepartments() {
    const [departments, setDepartments] = useState([]);

    useEffect(() => {
        const loadDepartments = async () => {
            try {
                const response = await getDepartments();

                setDepartments(response.data?.data || []);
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