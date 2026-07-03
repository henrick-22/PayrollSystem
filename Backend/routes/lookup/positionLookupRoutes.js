const express = require("express");

const router = express.Router();

const positionController = require("../../controllers/lookup/positionLookupController");

const authMiddleware = require("../../middleware/authMiddleware");

router.get(
    "/",
    authMiddleware,
    positionController.getAll
);

module.exports = router;