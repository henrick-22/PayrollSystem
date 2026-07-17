import api from "../../api";

export const getPositions = () =>
    api.get("/positions");

export const getPositionById = (id) =>
    api.get(`/positions/${id}`);

export const createPosition = (position) =>
    api.post("/positions", position);

export const updatePosition = (id, position) =>
    api.put(`/positions/${id}`, position);

export const deletePosition = (id) =>
    api.delete(`/positions/${id}`);