const express = require("express");

const router = express.Router();

router.use("/employees", require("./employeeRoutes"));
router.use("/departments", require("./departmentRoutes"));
router.use("/positions", require("./positionRoutes"));
router.use("/genders", require("./genderRoutes"));

router.use("/work-history", require("./employee/workHistoryRoutes"));
// router.use("/education", require("./employee/educationRoutes"));
// router.use("/family", require("./employee/familyRoutes"));
// router.use("/government", require("./employee/governmentRoutes"));
// router.use("/documents", require("./employee/documentRoutes"));

module.exports = router;