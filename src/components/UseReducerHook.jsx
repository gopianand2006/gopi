import React ,{useReducer} from 'react'
import { InitialState,CountReducer } from '../reducer/CountReducer'

export default function UseReducerHook() {
    const [state, dispatch] = useReducer(CountReducer, InitialState)

    return (
        <div>
            <h1>{state.count}</h1>
            <button onClick={() => dispatch({ type: "INCREMENT" })}>increment</button>
            <button onClick={() => dispatch({ type: "DECREMENT" })}>decrement</button>
            <button onClick={() => dispatch({ type: "RESET" })}>reset</button>
        </div>
    )
}
