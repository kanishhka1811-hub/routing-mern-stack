import { useState, useEffect } from "react";
import axios from "axios";

function StudentCard() {

    const [students, setStudents] = useState([]);

    // ADD USER
    function addUser() {

        axios.post('https://jsonplaceholder.typicode.com/users', {
            name: 'John Doe',
            email: 'john.doe@example.com'
        })
            .then((response) => {
                setStudents((prev) => [...prev, response.data]);
            });

    }

    // GET USERS
    function getUsers() {

        axios.get('https://jsonplaceholder.typicode.com/users')
            .then((response) => {
                setStudents(response.data);
            });

    }

    // LOAD USERS
    useEffect(() => {
        getUsers();
    }, []);

    // UPDATE USER
    function updateUser(id) {

        axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, {
            name: 'Updated Name',
            email: 'john.updated@example.com'
        })
            .then((response) => {
                setStudents((prev) =>
                    prev.map((student) =>
                        student.id === id ? response.data : student
                    )
                );
            });

    }

    // DELETE USER
    function deleteUser(id) {

        axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(() => {
                setStudents((prev) =>
                    prev.filter((student) => student.id !== id)
                );
            });

    }

    return (
        <div>

            <h1>Student Cards</h1>

            <button onClick={addUser}>Add Student</button>

            <ul>

                {students.map((student) => (

                    <li key={student.id}>

                        <h3>{student.name}</h3>

                        <p>{student.email}</p>

                        <button onClick={() => updateUser(student.id)}>
                            Update
                        </button>

                        <button onClick={() => deleteUser(student.id)}>
                            Delete
                        </button>

                    </li>

                ))}

            </ul>

        </div>
    );

}

export default StudentCard;