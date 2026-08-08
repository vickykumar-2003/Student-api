// data/students.js
// In-memory "database" for students.
// Since we are not using a real database, this array holds all data
// while the server is running. Data resets when the server restarts.

let students = [
  { id: 1, name: "Vicky Kumar", age: 22, course: "Computer Science" },
  { id: 2, name: "Aman Sharma", age: 21, course: "Information Technology" },
];

// Auto-increment counter used to generate unique IDs for new students.
let currentId = 3;

// Return all students
export const getAllStudents = () => students;

// Find a single student by numeric ID
export const getStudentById = (id) => students.find((student) => student.id === id);

// Add a new student and auto-generate its ID
export const addStudent = ({ name, age, course }) => {
  const newStudent = {
    id: currentId++,
    name,
    age,
    course,
  };
  students.push(newStudent);
  return newStudent;
};

// Update an existing student by ID.
// Only the fields passed in `updatedFields` are changed (partial update supported).
export const updateStudent = (id, updatedFields) => {
  const index = students.findIndex((student) => student.id === id);
  if (index === -1) return null;

  students[index] = { ...students[index], ...updatedFields };
  return students[index];
};

// Delete a student by ID. Returns the deleted student, or null if not found.
export const deleteStudent = (id) => {
  const index = students.findIndex((student) => student.id === id);
  if (index === -1) return null;

  const [deletedStudent] = students.splice(index, 1);
  return deletedStudent;
};
