import { useEffect, useState } from "react";
import axios from 'axios';
function Todos() {
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/todos')
            .then((response) => setData(response.data));
    }, []);

    return (
        <div>
            <h1>To-do List</h1>

            <ul>
                {data.slice(0, 30).map((todo) => (
                    <li key={todo.id}>
                        <h3>{todo.title}</h3>
                        <p>ID: {todo.id}</p>
                        <p>
                            Status: {todo.completed ? "Completed" : "Pending"}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Todos;