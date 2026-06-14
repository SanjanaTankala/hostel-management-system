const express = require("express");
    

const router = express.Router();

const {
  addStudent,
  getStudents,
  getMyStudent,
  getStudent,
  updateStudent,
  deleteStudent,
  assignRoom,
} = require(
  "../controllers/studentController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);
const authorize = require(
  "../middleware/roleMiddleware"
);



router.post(
  "/",
  protect,
  authorize("admin"),
  addStudent
);

router.get(
  "/",
  protect,
  getStudents
);

router.get(
  "/my",
  protect,
  authorize("student"),
  getMyStudent
);

router.put(
  "/assign-room/:id",
  protect,
  assignRoom
);

router.get(
  "/:id",
  protect,
  getStudent
);

router.put(
  "/:id",
  protect,
  updateStudent
);

router.delete(
  "/:id",
  protect,
  deleteStudent
);

module.exports = router;