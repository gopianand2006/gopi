import React,{useState,useEffect} from 'react'
import axios from 'axios'
import Navigation from './Navigation'
export default function Crud() {
    const [data, setData] = useState(
        {name:"",
        email:""
    });
    const [users, setUsers] = useState([]);
    const [Error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    function handleSubmit() {
        axios.post('https://jsonplaceholder.typicode.com/users', data)
        .then(response => {
            
            console.log('Data submitted successfully:', response.data);
            alert("Data submitted successfully!");
        })
        .catch(error => {
            console.error('Error submitting data:', error);
            setError("Error submitting data");
        });
    }

        useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            setUsers(response.data);
            setLoading(false);
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            setError("Error fetching data");
            setLoading(false);
        });
    }, []);
  return (
    <div>
        <Navigation/>
        <input type="text" placeholder='Name'  onChange={(e)=>setData({...data, name:e.target.value})}/>
        <input type="text" placeholder='Email' onChange={(e)=>setData({...data, email:e.target.value})}/>
        <button onClick={handleSubmit}>Submit</button>
        {Error && <p>{Error}</p>}

        {loading ? (
            <div>Loading...</div>
        ) : (
            <div>
                {users.map(user => (
                    <div key={user.id}>{user.name} - {user.email}</div>
                ))}
            </div>
        )}
    </div>
  )
}
