import { useState } from "react"

function Parent() {
    let data1 = "divya"
    const [nameee, setName] = useState(data1)
    function handleClick(data2) {
        setName(data2)
    }
    return (
        <div>
            <Child handleClick={handleClick} />
            <p>{nameee}</p>
        </div>
    )
}


function Child({ name, handleClick }) {
    let data2 = "srinika"
    return (
        <div>
            <p>{name}</p>
            <button onClick={() => handleClick(data2)}>click</button>
        </div>
    )
}
export default Parent