import { useEffect, useState } from "react";
import { getPositions } from "@/services/humanresources/positionService";

function usePositions() {
    const [positions, setPositions] = useState([]);

    useEffect(() => {
        const loadPositions = async () => {
            try {
                const response = await getPositions();

                setPositions(response.data?.data || []);
            } catch (error) {
                console.error("Error loading positions:", error);
                setPositions([]);
            }
        };

        loadPositions();
    }, []);

    return positions;
}

export default usePositions;