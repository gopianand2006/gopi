export const InitialFormState = {
    name: "",
    email: "",
    password: ""
}

export function FormReducers(state, action) {
    switch (action.type) {
        case "NAME":
            return { ...state, name: action.payload }
        case "EMAIL":
            return { ...state, email: action.payload }
        case "PASSWORD":
            return { ...state, password: action.payload }
        case "RESET":
            return InitialFormState
        default:
            return state
    }
}