import api from "../../api";

export const getGenders = () =>
    api.get("/genders");

export const getGenderById = (id) =>
    api.get(`/genders/${id}`);

export const createGender = (gender) =>
    api.post("/genders", gender);

export const updateGender = (id, gender) =>
    api.put(`/genders/${id}`, gender);

export const deleteGender = (id) =>
    api.delete(`/genders/${id}`);