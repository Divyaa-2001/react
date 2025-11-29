import { useEffect, useState } from "react"
import { fakeFetch } from "./fakeFetch"


function ProblemThree({ heading, height, width }) {
    const [img, setImg] = useState([])

    useEffect(() => {
        fakeFetch('https://example.com/api/user')
            .then((res) => {
                setImg([res.data])
                console.log(res)
                console.log(res.data)

            })
    }, [])
    return (
        <div>
            {
                img.map((items, index) => (
                    <div key={index}>
                        <h1>{heading}</h1>
                        <h1>
                            {items.name}  </h1>
                        <img style={{ height: height, width: width }} src={items.image} />
                        <h1>{items.likes}  </h1>
                        <h1>{items.comments}</h1>

                    </div>
                ))
            }
        </div>
    )
}
export default ProblemThree