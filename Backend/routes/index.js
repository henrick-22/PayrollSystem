const express = require("express");

const router = express.Router();

router.use("/auth", require("./authRoutes"));
router.use("/employees", require("./employeeRoutes"));

module.exports = router;