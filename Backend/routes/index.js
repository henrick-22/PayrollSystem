const express = require("express");

const router = express.Router();

router.use("/auth", require("./authRoutes"));
router.use("/employees", require("./employeeRoutes"));
router.use("/departmentLookup", require("./lookup/departmentLookupRoutes"));
router.use("/positionsLookup", require("./lookup/positionLookupRoutes"));
router.use("/genderLookup", require("./lookup/genderLookupRoutes"));

module.exports = router;