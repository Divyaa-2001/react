import { useEffect, useState } from "react"
import { fakeFetch } from "./fakeFetch"

function ProblemFour() {

    const [data, setData] = useState([])

    useEffect(() => {
        fakeFetch("https://example.com/api/userchat")
            .then((res) => {
                setData(res.data)
                console.log(res.data)
            })
    }, [])
    return (
        <div>
            {data.map((items, index) => (
                <div key={index}>
                    <h2>Name: {items.name}</h2>

                    {items.messages.map((chat, idx) => (
                        <p key={idx}>
                            <b>{chat.from}:</b> {chat.message}
                        </p>
                    ))}

                    <hr />
                </div>
            ))}
        </div>
    )
}
export default ProblemFour