import api from "../../api";

export const getPositions = async () => {
    return await api.get("/positions");
};