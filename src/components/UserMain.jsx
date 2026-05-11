import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../users/userSlice";
import Loader from "./Loader";
import Error from "./Error";
function UserMain() {
const dispatch = useDispatch();
const {
users,
loading,
error,
} = useSelector((state) => state.users);
useEffect(() => {
dispatch(fetchUsers());
}, [dispatch]);

if (loading) return <Loader />;
if (error) return <Error message={error} />;
return (
<div>
<h1>User List</h1>

{users.map((user) => (
<div key={user.id}>
<h3>{user.name}</h3>
<p>{user.email}</p>
</div>
))}
</div>
);
}
export default UserMain;