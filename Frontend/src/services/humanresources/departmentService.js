import api from "../../api";

export const getDepartments = async () => {
    return await api.get("/departments");
};