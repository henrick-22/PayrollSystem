const AuditModel = require("@shared/audit/models/auditModel");

const getEmployeeAuditLogs = async ({ dateFrom, dateTo, subFilterId }) => {
    const auditLogs = await AuditModel.find({
        parentModule: "HUMAN RESOURCES",
        subModule: "EMPLOYEE",
        dateFrom: dateFrom || "1800-01-01",
        dateTo: dateTo || "9999-12-31",
        subFilterId: subFilterId
    });

    return auditLogs;
};

module.exports = {
    getEmployeeAuditLogs
};