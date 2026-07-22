import api from "./index"; 

export const auditService = {
    getEmployeeAuditPdf: async () => {
        try {
            const response = await api.get("/reports/audit-trail/employee/pdf", {
                responseType: "blob"
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};