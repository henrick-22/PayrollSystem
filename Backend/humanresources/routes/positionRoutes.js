const express = require("express");

const router = express.Router();

const positionController = require("@hr/controllers/positionController");
const authMiddleware = require("@shared/middleware/authMiddleware");

router.get(
    "/",
    authMiddleware,
    positionController.getAll
);

router.get(
    "/:id",
    authMiddleware,
    positionController.getById
);

router.post(
    "/",
    authMiddleware,
    positionController.create
);

router.put(
    "/:id",
    authMiddleware,
    positionController.update
);

router.delete(
    "/:id",
    authMiddleware,
    positionController.delete
);

module.exports = router;