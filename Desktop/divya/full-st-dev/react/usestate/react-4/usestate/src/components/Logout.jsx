import { useState } from "react"

function Logout() {

    const [user, setUser] = useState("Divya")

    function handleLogout() {
        setUser("Anonymous")
    }

    return (
        <div>
            <h1>Name:{user}</h1>
            <button onClick={handleLogout}>Logout</button>
        </div>
    )
}
export default Logout