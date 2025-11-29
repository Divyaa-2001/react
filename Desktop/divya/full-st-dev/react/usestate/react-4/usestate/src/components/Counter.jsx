import { useState } from "react"

function Counter() {

    const [count, setCount] = useState(0)

    function handleIncrement(x, y) {
        setCount(count + 1)
        console.log(x, y)
    }
    function handleDecrement() {
        setCount(count - 1)
    }

    return (
        <div>
            {/* way-1 */}
            <button onClick={handleIncrement}>Increment</button>
            {/* way-2 */}
            <button onClick={() => handleIncrement(10, 20)}>Increment</button>
            <h1>{count}</h1>
            <button onClick={handleDecrement}>Decrement</button>
        </div>
    )
}
export default Counter