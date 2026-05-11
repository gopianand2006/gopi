import {createSlice,createAsyncThunk,} from "@reduxjs/toolkit";
import { usersAPI } from "./userAPI";

// Async thunk
export const fetchUsers = createAsyncThunk(
"users/fetchUsers",
async () => {
return await usersAPI.fetchUsers();
}
);

const userSlice = createSlice({
name: "users",
initialState: {
users: [],

loading: false,
error: null,
},
reducers: {},
extraReducers: (builder) => {
builder
// Pending
.addCase(fetchUsers.pending, (state) => {
state.loading = true;
state.error = null;
})
// Success
.addCase(fetchUsers.fulfilled, (state, action) => {
state.loading = false;
state.users = action.payload;
})
// Error
.addCase(fetchUsers.rejected, (state) => {
state.loading = false;
state.error = "Something went wrong";
});
},
});
export default userSlice.reducer;