import { useEffect, useState } from "react";
import { getGenders } from "../../services/lookup/genderLookupService";

function useGenders() {
    const [genders, setGenders] = useState([]);

    useEffect(() => {
        const loadGenders = async () => {
            try {
                const response = await getGenders();

                const genderArray = response.data?.data || [];

                console.log("Gender Array:", genderArray);
                setGenders(genderArray);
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