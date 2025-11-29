import { useEffect, useState } from "react"
import { fakeFetch } from "./fakeFetch"

function ProblemTwo() {

    const [products, setProducts] = useState([])
    // const [filteredProducts, setFilteredProducts] = useState([])

    useEffect(() => {
        fakeFetch("https://example.com/api/products")
            .then((response) => {
                setProducts(response.data.products)
                setFilteredProducts(response.data.products) // show all initially
            })
            .catch((err) => console.error(err))
    }, [])

    // 👉 filter function
    function showQuantityMoreThan20() {
        const result = products.filter((item) => item.quantity > 20)
        setProducts(result)
    }

    return (
        <div>
            <h1>Products</h1>

            {/* Button */}
            <button onClick={showQuantityMoreThan20}>
                Show Quantity
            </button>

            {/* Display Products */}
            {products.map((item, index) => (
                <p key={index}>
                    {item.name} — ₹{item.price} — Qty: {item.quantity}
                </p>
            ))}
        </div>
    )
}

export default ProblemTwo
