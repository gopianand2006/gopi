import React from 'react'
import { useFormik } from 'formik'

export default function Formicform() {

    const register = useFormik({
        initialValues: {
            name: "",
            email: ""
        },
        onSubmit: (values) => {
            console.log(values)
        }
    })

    return (
        <div>
            <form onSubmit={register.handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={register.values.name}
                    onChange={register.handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={register.values.email}
                    onChange={register.handleChange}
                />

                <button type="submit">Submit</button>
            </form>
        </div>
    )
}