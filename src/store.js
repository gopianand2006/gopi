import {configureStore} from '@reduxjs/toolkit'
import counterSlice from './counterSlice'
import userSlice from './users/userSlice';

export const store = configureStore({
    reducer: {
        counter: counterSlice,
        users: userSlice
    }
})
