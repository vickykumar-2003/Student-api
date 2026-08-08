# API Documentation — Student Management REST API

**Base URL:** `http://localhost:5000`

All responses are returned in **JSON** format. All requests with a body must send header:
```
Content-Type: application/json
```

---

## 1. Get All Students

**Endpoint:** `GET /students`

**Description:** Returns a list of all students currently stored.

**Sample Response — 200 OK**
```json
{
  "success": true,
  "count": 2,
  "data": [
    { "id": 1, "name": "Vicky Kumar", "age": 22, "course": "Computer Science" },
    { "id": 2, "name": "Aman Sharma", "age": 21, "course": "Information Technology" }
  ]
}
```

---

## 2. Get Student by ID

**Endpoint:** `GET /students/:id`

**Description:** Returns a single student matching the given ID.

**Sample Request:** `GET /students/1`

**Sample Response — 200 OK**
```json
{
  "success": true,
  "data": { "id": 1, "name": "Vicky Kumar", "age": 22, "course": "Computer Science" }
}
```

**Sample Response — 404 Not Found**
```json
{
  "success": false,
  "error": "Student with ID 99 not found"
}
```

**Sample Response — 400 Bad Request** (non-numeric ID, e.g. `/students/abc`)
```json
{
  "success": false,
  "error": "Invalid student ID. ID must be a number."
}
```

---

## 3. Create a New Student

**Endpoint:** `POST /students`

**Description:** Creates a new student. `id` is generated automatically — do not send it.

**Validation Rules:**
- `name` — required, non-empty string
- `age` — required, positive number
- `course` — required, non-empty string

**Sample Request Body**
```json
{
  "name": "Riya Verma",
  "age": 20,
  "course": "Artificial Intelligence"
}
```

**Sample Response — 201 Created**
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": { "id": 3, "name": "Riya Verma", "age": 20, "course": "Artificial Intelligence" }
}
```

**Sample Response — 400 Bad Request** (missing field)
```json
{
  "success": false,
  "error": "Name, age and course are required fields"
}
```

---

## 4. Update a Student

**Endpoint:** `PUT /students/:id`

**Description:** Updates one or more fields of an existing student. Send only the fields you want to change.

**Sample Request:** `PUT /students/1`
```json
{
  "age": 23,
  "course": "Data Science"
}
```

**Sample Response — 200 OK**
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": { "id": 1, "name": "Vicky Kumar", "age": 23, "course": "Data Science" }
}
```

**Sample Response — 404 Not Found**
```json
{
  "success": false,
  "error": "Student with ID 99 not found"
}
```

**Sample Response — 400 Bad Request** (empty body)
```json
{
  "success": false,
  "error": "Provide at least one field to update (name, age, course)"
}
```

---

## 5. Delete a Student

**Endpoint:** `DELETE /students/:id`

**Description:** Deletes a student by ID.

**Sample Request:** `DELETE /students/2`

**Sample Response — 200 OK**
```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": { "id": 2, "name": "Aman Sharma", "age": 21, "course": "Information Technology" }
}
```

**Sample Response — 404 Not Found**
```json
{
  "success": false,
  "error": "Student with ID 99 not found"
}
```

---

## HTTP Status Codes Used

| Code | Meaning               | When it's returned                              |
|------|-----------------------|--------------------------------------------------|
| 200  | OK                    | Successful GET, PUT, DELETE                      |
| 201  | Created               | Successful POST                                  |
| 400  | Bad Request           | Validation failure / invalid ID                  |
| 404  | Not Found             | Student or route doesn't exist                   |
| 500  | Internal Server Error | Unexpected server error                          |

---

## Error Response Format (Consistent Across All Endpoints)

```json
{
  "success": false,
  "error": "Descriptive error message"
}
```
