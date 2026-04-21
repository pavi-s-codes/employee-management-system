import React, { useState, useEffect } from 'react';
import Axios from 'axios';
import './App.css';

function App() {
  const [list, setList] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const getEmployees = () => {
    Axios.get('http://localhost:3001/employees').then((res) => setList(res.data));
  };

  useEffect(() => { getEmployees(); }, []);

  const addEmployee = () => {
    Axios.post('http://localhost:3001/create', { name, email, role, salary })
      .then(() => { 
        getEmployees(); 
        clearInputs();
      });
  };

  const updateEmployee = () => {
    Axios.put('http://localhost:3001/update', {
        id: editId, name, email, role, salary
    }).then(() => {
        getEmployees();
        setIsEditing(false);
        clearInputs();
    });
  };

  const deleteEmployee = (id) => {
    Axios.delete(`http://localhost:3001/delete/${id}`).then(() => {
      setList(list.filter((val) => val.id !== id));
    }).catch((err) => console.log("Delete Error:", err));
  };

  const showEditBox = (val) => {
    setIsEditing(true);
    setEditId(val.id);
    setName(val.name);
    setEmail(val.email);
    setRole(val.role);
    setSalary(val.salary);
  };

  const clearInputs = () => {
    setName("");
    setEmail("");
    setRole("");
    setSalary(0);
  };

  return (
    <div className="App">
      <h1>Employee Management</h1>
      
      {/* Dynamic Form: Changes based on editing status */}
      <div className="form">
        <h3>{isEditing ? "Update Employee" : "Add Employee"}</h3>
        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="text" placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} />
        <input type="number" placeholder="Salary" value={salary} onChange={(e) => setSalary(e.target.value)} />
        
        {isEditing ? (
          <div className="button-group">
            <button className="save-btn" onClick={updateEmployee}>Save Changes</button>
            <button className="cancel-btn" onClick={() => { setIsEditing(false); clearInputs(); }}>Cancel</button>
          </div>
        ) : (
          <button onClick={addEmployee}>Add Employee</button>
        )}
      </div>

      {/* Main Employee Table */}
      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {list.map((val, index) => (
            <tr key={val.id}>
              <td className="sno">{index + 1}</td>
              <td>{val.name}</td>
              <td>{val.email}</td>
              <td>{val.role}</td>
              <td>{val.salary}</td>
              <td>
                <button className="update-btn" onClick={() => showEditBox(val)}>Edit</button>
                <button className="delete-btn" onClick={() => deleteEmployee(val.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;