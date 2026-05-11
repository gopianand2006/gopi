import React, { useState } from "react";
import { getUsers, addUser, deleteUser, updateUser } from "../api";

function Dashboard() {
const [users, setUsers] = useState([]);
const [name, setName] = useState("");
const fetchData = async () => {

const data = await getUsers();
setUsers(data);
};
// useEffect(() => {
// fetchData();
// }, []);
const handleAdd = async () => {
await addUser({ name });
setName("");
fetchData();
};
const handleDelete = async (id) => {
await deleteUser(id);
fetchData();
};
const handleUpdate = async (id) => {
const newName = prompt("Enter new name");
await updateUser(id, { name: newName });
fetchData();
};
return (
<div>
<h2>CRUD Dashboard</h2>
<input value={name} onChange={(e) => setName(e.target.value)} />
<button onClick={handleAdd}>Add</button>
{users.map(user => (
<div key={user.id}>
<p>{user.name}</p>
<button onClick={() => handleUpdate(user.id)}>Edit</button>
<button onClick={() => handleDelete(user.id)}>Delete</button>
</div>
))}
</div>
);
}
export default Dashboard;