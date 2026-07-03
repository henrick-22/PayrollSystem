const express = require("express");

const router = express.Router({ mergeParams: true });

const authMiddleware = require("../../middleware/authMiddleware");

const workHistoryController = require("../../controllers/employee/workHistoryController");

router.get(
    "/",
    authMiddleware,
    workHistoryController.getByEmployeeId
);

router.post(
    "/",
    authMiddleware,
    workHistoryController.create
);

router.put(
    "/:id",
    authMiddleware,
    workHistoryController.update
);

router.delete(
    "/:id",
    authMiddleware,
    workHistoryController.remove
);



module.exports = router;