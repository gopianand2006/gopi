const BASE_URL = "https://last-548a0-default-rtdb.firebaseio.com/users";
// GET

export const getUsers = async () => {
const res = await fetch(`${BASE_URL}.json`);
const data = await res.json();
return Object.keys(data || {}).map(id => ({
id,
...data[id]
}));
};
// POST
export const addUser = async (user) => {
await fetch(`${BASE_URL}.json`, {
method: "POST",
body: JSON.stringify(user),
});
};
// DELETE
export const deleteUser = async (id) => {
await fetch(`${BASE_URL}/${id}.json`, {
method: "DELETE",
});
};
// UPDATE
export const updateUser = async (id, user) => {
await fetch(`${BASE_URL}/${id}.json`, {
method: "PATCH",
body: JSON.stringify(user),
});
};