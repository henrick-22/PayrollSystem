const express = require("express");

const router = express.Router();

const departmentLookupController = require("../../controllers/lookup/departmentLookupController");

const authMiddleware = require("../../middleware/authMiddleware");

router.get(
    "/",
    authMiddleware,
    departmentLookupController.getAll
);

module.exports = router;