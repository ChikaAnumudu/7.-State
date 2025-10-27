import React from "react";
import { useState } from "react";


const App = () => {

    const [count, setCount] = useState(0);
    const pleaseClick = () => {
        setCount(count + 1)
    }
    const pleaseClick$reduce = () => {
        setCount(count - 1)
    }
    return(
        <div className="container">
            <h1>{count}</h1>
            <br />
            <button onClick={pleaseClick}>Click Me and Add</button>
            <button onClick={pleaseClick$reduce}>Click Me and minus</button>
        </div>
    )
}

export default App;