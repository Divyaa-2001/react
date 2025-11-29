import { useState } from "react"

function JumpThree() {

    const [count, setCount] = useState(0)
    function handleInc() {
        setCount(count + 3)
        // setCount(count + 1)
        // setCount(count + 1)
    }

    return (
        <div>
            <button onClick={handleInc}>incrementing by three</button>
            <h1>{count}</h1>
        </div>
    )
}
export default JumpThree