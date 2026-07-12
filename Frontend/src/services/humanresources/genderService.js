import api from "../../api";

export const getGenders = async () => {
    return await api.get("/genders");
};