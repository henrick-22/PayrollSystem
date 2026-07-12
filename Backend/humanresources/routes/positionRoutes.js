const express = require("express");

const router = express.Router();

const positionController = require("@hr/controllers/positionController");
const authMiddleware = require("@shared/middleware/authMiddleware");

router.get(
    "/",
    authMiddleware,
    positionController.getAll
);

module.exports = router;