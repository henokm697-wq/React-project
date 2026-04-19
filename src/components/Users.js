import React, { useEffect, useState } from 'react'
import axios from 'axios';
function Users() {
    const [users, setUser] = useState([]);
    const getusers = async () => {
        const res = await axios.get("http://localhost:5000/users");
        setUser(res.users);

    }
    useEffect(() => {
        getusers();
    }, []);
    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>name</th>
                        <th>email</th>
                        <th>action</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, index) => {
                        return <tr key={index}>
                            <td>{user.ID}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                        </tr>
                    })
                    }

                </tbody>
            </table>
        </div>
    )


}

export default Users
