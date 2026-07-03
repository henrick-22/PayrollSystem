const express = require("express");

const router = express.Router();

const genderLookupController = require("../../controllers/lookup/genderLookupController");

const authMiddleware = require("../../middleware/authMiddleware");


router.get(
    "/",
    authMiddleware,
    genderLookupController.getAll
);

module.exports = router;