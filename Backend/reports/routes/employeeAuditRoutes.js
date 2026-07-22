const express = require("express");
const router = express.Router();

const employeeAuditController = require("@reports/controllers/employeeAuditController");
const authMiddleware = require("@shared/middleware/authMiddleware");

router.get(
    "/employee",
    authMiddleware,
    employeeAuditController.previewEmployeeAuditPdf
);

module.exports = router;