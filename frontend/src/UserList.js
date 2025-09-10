import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';

function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/users/');
            setUsers(response.data);
        } catch (error) {
            console.error('Failed to fetch users', error);
        }
    };

    const deleteUser = async (userId) => {
        try {
            const response = await axios.delete(`http://localhost:8000/api/users/${userId}/delete/`, {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
            });
            if (response.status === 204) {
                setUsers(users.filter(user => user.id !== userId));
            } else {
                console.error('Failed to delete user', response);
            }
        } catch (error) {
            console.error('Failed to delete user', error);
        }
    };
    

    axios.get('http://localhost:8000/api/users/', {
    headers: {
        'Authorization': `Bearer ${localStorage.getItem('access_token')}`
    }
})
.then(response => setUsers(response.data))
.catch(error => console.error('Failed to fetch users', error));


const history = useHistory();

const redirectToHome = () => {
    history.push('/home');
    window.location.reload();
};

    return (
        <div>
            <h1>List of users</h1>
            <ul>
                {users.map(user => (
                    <li key={user.id}>
                        {user.username} - <button onClick={() => deleteUser(user.id)}>Delete</button>
                    </li>
                ))}
            </ul>
            <button onClick={redirectToHome} className="home-button">Home page</button>
        </div>
    );
}

export default UserList;
