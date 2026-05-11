import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from
"firebase/auth";
import app from "./firebase";
const auth = getAuth(app);
// Register
export const registerUser = (email, password) => {
return createUserWithEmailAndPassword(auth, email, password);
};
// Login
export const loginUser = (email, password) => {
return signInWithEmailAndPassword(auth, email, password);
};