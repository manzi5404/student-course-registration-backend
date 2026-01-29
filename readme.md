# Student Course Registration System – Backend

## Project Overview
This project is a **Student Course Registration System** for a TVET training center.  
It allows:
- Student registration
- Course management
- Enrollment of students into courses
- Viewing enrolled courses

The backend is implemented using **Node.js + Express** and **MySQL**.  
Data is returned in **JSON format**.  

---

## 1. How the Backend System Works
- The **Express server** runs at `http://localhost:3000`.
- The system exposes RESTful API endpoints to:
  - Register students (`POST /students`)
   ![alt text](image-1.png)
  - View students (`GET /students`)
  ![alt text](image.png)
  - Enroll students in courses (`POST /enrollments`)
  - Optional: Update (`PUT /students/:id`) 
  ![alt text](image-2.png)
  -Delete (`DELETE /students/:id`) students
  ![alt text](image-4.png)
- Connects to MySQL database **`tvet_system`** with three tables:
  - `students`
  - `courses`
  - `enrollments`

**Server Workflow**:  
1. Client sends a request (Postman, browser, or frontend).  
2. Express server receives and parses JSON request.  
3. Server executes SQL queries via `mysql2` package.  
4. MySQL database stores or retrieves data.  
5. Server sends JSON response back to client.

---

## 2. Sample Data in Database

### Students
| ID | Name         | Email                | Phone        |
|----|--------------|--------------------|--------------|
| 1  | Manzi Lucky  | ManziLucky@gmail.com | 078004043200 |
| 2  | Mugabe Joshua   | Manzi Lucky@gmail.com  | 078112341    |

### Courses
| ID | Course Name       | Duration |
|----|-----------------|----------|
| 1  | Web Development  | 6 months |
| 2  | Data Science     | 6 months |

### Enrollments
| ID | Student ID | Course ID | Enrollment Date |
|----|------------|-----------|----------------|
| 1  | 1          | 1         | 2026-01-28     |
| 2  | 2          | 2         | 2026-01-28     |

---

## 3. API Endpoints

### POST /students – Register a Student
- URL: `http://localhost:3000/students`
- Body (JSON):
```json
{
  "name": "Alice Johnson",
  "email": "alice@gmail.com",
  "phone": "0782222222"
}
