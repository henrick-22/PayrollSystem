const express = require("express");

const router = express.Router();

const genderController = require("@hr/controllers/genderController");
const authMiddleware = require("@shared/middleware/authMiddleware");

router.get(
    "/",
    authMiddleware,
    genderController.getAll
);

router.get(
    "/:id",
    authMiddleware,
    genderController.getById
);

router.post(
    "/",
    authMiddleware,
    genderController.create
);

router.put(
    "/:id",
    authMiddleware,
    genderController.update
);

router.delete(
    "/:id",
    authMiddleware,
    genderController.delete
);

module.exports = router;