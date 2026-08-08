// controllers/studentController.js
// Controllers contain the actual business logic for each route.
// Every function follows the pattern: try { ... } catch (err) { next(err) }
// so that all errors flow into our centralized error-handling middleware.

import * as StudentModel from "../data/students.js";

// @desc    Get all students
// @route   GET /students
export const getStudents = (req, res, next) => {
  try {
    const students = StudentModel.getAllStudents();
    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single student by ID
// @route   GET /students/:id
export const getStudent = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      const error = new Error("Invalid student ID. ID must be a number.");
      error.statusCode = 400;
      throw error;
    }

    const student = StudentModel.getStudentById(id);

    if (!student) {
      const error = new Error(`Student with ID ${id} not found`);
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new student
// @route   POST /students
export const createStudent = (req, res, next) => {
  try {
    const { name, age, course } = req.body;

    // Validation: all fields required
    if (!name || age === undefined || age === null || !course) {
      const error = new Error("Name, age and course are required fields");
      error.statusCode = 400;
      throw error;
    }

    if (typeof name !== "string" || name.trim().length === 0) {
      const error = new Error("Name must be a non-empty string");
      error.statusCode = 400;
      throw error;
    }

    if (typeof age !== "number" || Number.isNaN(age) || age <= 0) {
      const error = new Error("Age must be a valid positive number");
      error.statusCode = 400;
      throw error;
    }

    if (typeof course !== "string" || course.trim().length === 0) {
      const error = new Error("Course must be a non-empty string");
      error.statusCode = 400;
      throw error;
    }

    const newStudent = StudentModel.addStudent({ name, age, course });

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: newStudent,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an existing student
// @route   PUT /students/:id
export const updateStudentDetails = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      const error = new Error("Invalid student ID. ID must be a number.");
      error.statusCode = 400;
      throw error;
    }

    const { name, age, course } = req.body;

    // Build an object with only the fields the client actually sent
    const updatedFields = {};
    if (name !== undefined) updatedFields.name = name;
    if (age !== undefined) updatedFields.age = age;
    if (course !== undefined) updatedFields.course = course;

    if (Object.keys(updatedFields).length === 0) {
      const error = new Error(
        "Provide at least one field to update (name, age, course)"
      );
      error.statusCode = 400;
      throw error;
    }

    if (updatedFields.age !== undefined) {
      if (typeof updatedFields.age !== "number" || updatedFields.age <= 0) {
        const error = new Error("Age must be a valid positive number");
        error.statusCode = 400;
        throw error;
      }
    }

    const updatedStudent = StudentModel.updateStudent(id, updatedFields);

    if (!updatedStudent) {
      const error = new Error(`Student with ID ${id} not found`);
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: updatedStudent,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a student
// @route   DELETE /students/:id
export const removeStudent = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      const error = new Error("Invalid student ID. ID must be a number.");
      error.statusCode = 400;
      throw error;
    }

    const deletedStudent = StudentModel.deleteStudent(id);

    if (!deletedStudent) {
      const error = new Error(`Student with ID ${id} not found`);
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: deletedStudent,
    });
  } catch (error) {
    next(error);
  }
};
