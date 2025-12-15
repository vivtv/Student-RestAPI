const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory data store for students
let students = [
    {
        id: 100,
        name: "Emma Johnson",
        age: 5,
        grade: "Kindergarten"
    },
    {
        id: 101,
        name: "Olivia Smith",
        age: 6,
        grade: "Kindergarten"
    },
    {
        id: 102,
        name: "Noah Williams",
        age: 5,
        grade: "Kindergarten"
    },
    {
        id: 103,
        name: "Ava Brown",
        age: 6,
        grade: "Kindergarten"
    },
    {
        id: 104,
        name: "Liam Jones",
        age: 5,
        grade: "Kindergarten"
    },
    {
        id: 105,
        name: "Sophia Garcia",
        age: 6,
        grade: "Kindergarten"
    },
    {
        id: 106,
        name: "Mason Miller",
        age: 5,
        grade: "Kindergarten"
    },
    {
        id: 107,
        name: "Isabella Davis",
        age: 6,
        grade: "Kindergarten"
    },
    {
        id: 108,
        name: "Ethan Rodriguez",
        age: 5,
        grade: "Kindergarten"
    },
    {
        id: 109,
        name: "Mia Martinez",
        age: 6,
        grade: "Kindergarten"
    }
];

let nextId = 110;

// GET /students - Get all students
app.get('/students', (req, res) => {
    res.json(students);
});

// GET /students/:id - Get a specific student by ID
app.get('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    
    if (!student) {
        return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json(student);
});

// POST /students - Create a new student
app.post('/students', (req, res) => {
    const { name, age, grade } = req.body;
    
    if (!name) {
        return res.status(400).json({ error: 'Name is required' });
    }
    
    const newStudent = {
        id: nextId++,
        name: name,
        age: age || 5,
        grade: grade || "Kindergarten"
    };
    
    students.push(newStudent);
    res.status(201).json(newStudent);
});

// PUT /students/:id - Update a student
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === id);
    
    if (studentIndex === -1) {
        return res.status(404).json({ error: 'Student not found' });
    }
    
    const { name, age, grade } = req.body;
    
    // Update only provided fields
    if (name !== undefined) {
        students[studentIndex].name = name;
    }
    if (age !== undefined) {
        students[studentIndex].age = age;
    }
    if (grade !== undefined) {
        students[studentIndex].grade = grade;
    }
    
    res.json(students[studentIndex]);
});

// DELETE /students/:id - Delete a student
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === id);
    
    if (studentIndex === -1) {
        return res.status(404).json({ error: 'Student not found' });
    }
    
    const deletedStudent = students.splice(studentIndex, 1)[0];
    res.json({ message: 'Student deleted successfully', student: deletedStudent });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Available endpoints:`);
    console.log(`  GET    /students`);
    console.log(`  GET    /students/:id`);
    console.log(`  POST   /students`);
    console.log(`  PUT    /students/:id`);
    console.log(`  DELETE /students/:id`);
});

