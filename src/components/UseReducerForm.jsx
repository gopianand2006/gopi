import React, { useReducer } from 'react'
import { InitialFormState, FormReducers } from '../reducer/FormReducer'

export default function FormReducerComponent() {
    const [state, dispatch] = useReducer(FormReducers, InitialFormState)

    return (
        <div>
            <input
                type="text"
                placeholder="enter name:"
                value={state.name}
                onChange={(e) =>
                    dispatch({ type: "NAME", payload: e.target.value })
                }
            />

            <input
                type="email"
                placeholder="enter email:"
                value={state.email}
                onChange={(e) =>
                    dispatch({ type: "EMAIL", payload: e.target.value })
                }
            />

            <input
                type="password"
                placeholder="enter password:"
                value={state.password}
                onChange={(e) =>
                    dispatch({ type: "PASSWORD", payload: e.target.value })
                }
            />

            <button onClick={() => dispatch({ type: "RESET" })}>
                submit
            </button>

            <h1>name: {state.name}</h1>
            <h1>email: {state.email}</h1>
            <h1>password: {state.password}</h1>
        </div>
    )
}