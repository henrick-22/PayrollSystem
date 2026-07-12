const express = require("express");
const router = express.Router();

const employeeController = require("@hr/controllers/employeeController");
const authMiddleware = require("@shared/middleware/authMiddleware");
const workHistoryRoutes = require("./employee/workHistoryRoutes");

router.get("/", authMiddleware, employeeController.getEmployees);

router.get("/:id", authMiddleware, employeeController.getById);

router.post("/", authMiddleware, employeeController.create);

router.put("/:id", authMiddleware, employeeController.update);

router.delete("/:id", authMiddleware, employeeController.remove);

router.use("/:employeeId/work-history", workHistoryRoutes);

module.exports = router;