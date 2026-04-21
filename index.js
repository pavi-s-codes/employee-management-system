const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: '127.0.0.1',        // Use the IP address instead of 'localhost'
    user: 'root',      
    password: 'Pavi@123', 
    database: 'employee_db',
    port: 3307                // Explicitly set the port
});

app.get('/employees', (req, res) => {
    db.query("SELECT * FROM employees", (err, result) => {
        if (err) res.status(500).send(err);
        else res.send(result);
    });
});

app.post('/create', (req, res) => {
    const { name, email, role, salary } = req.body;
    db.query("INSERT INTO employees (name, email, role, salary) VALUES (?,?,?,?)",
        [name, email, role, salary], (err) => {
            if (err) res.status(500).send(err);
            else res.send("Added");
        });
});

// Update Employee
// Ensure this is in your server/index.js
app.put('/update', (req, res) => {
    const { name, email, role, salary, id } = req.body;
    db.query(
        "UPDATE employees SET name=?, email=?, role=?, salary=? WHERE id=?",
        [name, email, role, salary, id],
        (err, result) => {
            if (err) {
                console.log(err);
                res.status(500).send(err);
            } else {
                res.send(result);
            }
        }
    );
});
app.delete('/delete/:id', (req, res) => {
    const id = req.params.id;
    console.log("Deleting employee with ID:", id); // This helps you debug!
    
    db.query("DELETE FROM employees WHERE id = ?", id, (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send(err);
        } else {
            res.send("Deleted Successfully");
        }
    });
});

app.listen(3001, () => console.log("Server running on port 3001"));