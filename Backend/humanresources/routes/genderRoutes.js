const express = require("express");

const router = express.Router();

const genderController = require("@hr/controllers/genderController");
const authMiddleware = require("@shared/middleware/authMiddleware");

router.get(
    "/",
    authMiddleware,
    genderController.getAll
);

module.exports = router;