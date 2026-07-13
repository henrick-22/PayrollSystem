const express = require("express");

const router = express.Router();

const departmentController = require("@hr/controllers/departmentController");
const authMiddleware = require("@shared/middleware/authMiddleware");

router.get(
    "/",
    authMiddleware,
    departmentController.getAll
);

router.get(
    "/:id",
    authMiddleware,
    departmentController.getById
);

router.post(
    "/",
    authMiddleware,
    departmentController.create
);

router.put(
    "/:id",
    authMiddleware,
    departmentController.update
);

router.delete(
    "/:id",
    authMiddleware,
    departmentController.delete
);

module.exports = router;