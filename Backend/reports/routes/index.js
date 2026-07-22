const express = require("express");
const router = express.Router();

const employeeAuditRoutes = require("./employeeAuditRoutes");

router.use("/audit-trail", employeeAuditRoutes);

module.exports = router;