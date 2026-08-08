// routes/studentRoutes.js
// Defines all the routes related to students and maps them to
// their respective controller functions. Uses express.Router()
// to keep routing logic separate from server setup (MVC pattern).

import express from "express";
import {
  getStudents,
  getStudent,
  createStudent,
  updateStudentDetails,
  removeStudent,
} from "../controllers/studentController.js";

const router = express.Router();

router.get("/", getStudents); // GET    /students
router.get("/:id", getStudent); // GET    /students/:id
router.post("/", createStudent); // POST   /students
router.put("/:id", updateStudentDetails); // PUT    /students/:id
router.delete("/:id", removeStudent); // DELETE /students/:id

export default router;
