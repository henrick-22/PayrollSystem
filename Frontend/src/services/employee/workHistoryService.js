import api from "@/api";

export const getWorkHistory = (employeeId) => 
    api.get(`/employees/${employeeId}/work-history`).then(res => res.data);

export const createWorkHistory = (employeeId, workHistory) => 
    api.post(`/employees/${employeeId}/work-history`, workHistory).then(res => res.data);

export const updateWorkHistory = (employeeId, id, workHistory) => 
    api.put(`/employees/${employeeId}/work-history/${id}`, workHistory).then(res => res.data);

export const deleteWorkHistory = (employeeId, id) => 
    api.delete(`/employees/${employeeId}/work-history/${id}`).then(res => res.data);