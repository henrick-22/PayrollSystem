import { useEffect, useState } from "react";
import { getPositions } from "../../services/lookup/positionLookupService";

function usePositions() {
    const [positions, setPositions] = useState([]);

    useEffect(() => {
        const loadPositions = async () => {
            try {
                const response = await getPositions();

                // Pumasok sa response.data.data para makuha ang mismong array
                const positionData = response.data?.data || [];

                console.log("Position Data:", positionData);
                setPositions(positionData);
            } catch (error) {
                console.error("Error loading positions:", error);
                setPositions([]); // Fallback sa empty array para safe sa .map()
            }
        };

        loadPositions();
    }, []);

    return positions;
}

export default usePositions;