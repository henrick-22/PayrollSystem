const express = require("express");

const router = express.Router();

const departmentController = require("@hr/controllers/departmentController");
const authMiddleware = require("@shared/middleware/authMiddleware");

router.get(
    "/",
    authMiddleware,
    departmentController.getAll
);

module.exports = router;