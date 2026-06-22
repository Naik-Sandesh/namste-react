import { useState } from "react";

const User = (props) =>{
    const [count] = useState(0)
    const [count2] = useState(2)

    const {name, contact} = props
    return(
        <div className="user-card">
            <h1>Count: {count}</h1>
            <h1>Count: {count2}</h1>
            <h2>Name:{name}</h2>
            <h3>Contact: {contact}</h3>
        </div>
    )
}

export default User;