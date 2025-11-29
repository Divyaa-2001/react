import { useEffect, useState } from "react"

function Useeffect() {

    const Api = "https://jsonplaceholder.typicode.com/todos"
    const [todos, setTodos] = useState([])

    useEffect(() => {
        fetch(Api)
            .then(response => response.json())
            .then(json => {
                console.log(json);
                setTodos(json); // This is an array of many todos
            })
            .catch(err => console.log(err));
    }, [])

    return (
        <div>
            {
                todos.map((items) => (
                    <div key={items.id}>
                        <h1>title: {items.title}</h1>
                        <h1>completed: {items.completed.toString()}</h1>
                        <h1>id: {items.id}</h1>
                        <hr />
                    </div>
                ))
            }
        </div>
    )
}

export default Useeffect;
