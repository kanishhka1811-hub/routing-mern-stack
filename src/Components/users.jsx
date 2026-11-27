import { useEffects, useState } from 'react';
import axios from 'axios';
function Users() {
    const[users,setUsers] = useState([]);
    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then((response)=>setUsers(response.data))
    },[]);
    return(
        <div>
            <h1>Users</h1>
            <ul>
                {users.map((user)=>(
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </div>
    )
}
export default Users