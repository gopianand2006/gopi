import React, { useState } from "react";
import { registerUser, loginUser } from "../auth";
import Navigation  from "./Navigation";
function Auth() {

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const handleRegister = async () => {
try {
await registerUser(email, password);
alert("Registered!");
} catch (err) {
alert(err.message);
}
};
const handleLogin = async () => {
try {
await loginUser(email, password);
alert("Logged in!");
} catch (err) {
alert(err.message);
}
};
return (
<div>
    <Navigation/>
<input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
<input type="password" placeholder="Password" onChange={(e) =>
setPassword(e.target.value)} />
<button onClick={handleRegister}>Register</button>
<button onClick={handleLogin}>Login</button>
</div>
);
}
export default Auth;