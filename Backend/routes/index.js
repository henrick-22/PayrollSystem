const express = require("express");

const router = express.Router();

router.use("/", require("@admin/routes"));
router.use("/", require("@hr/routes"));
router.use("/reports", require("@reports/audittrail/routes"));

module.exports = router;