import { useEffect, useState } from "react";
import { getGenders } from "@/services/humanresources/genderService";

function useGenders() {
    const [genders, setGenders] = useState([]);

    useEffect(() => {
        const loadGenders = async () => {
            try {
                const response = await getGenders();

                setGenders(response.data?.data || []);
            } catch (error) {
                console.error("Error fetching genders:", error);
                setGenders([]);
            }
        };

        loadGenders();
    }, []);

    return genders;
}

export default useGenders;