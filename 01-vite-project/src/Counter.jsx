import { useState } from "react";

function Counter() {
    const [counter, setCounter] = useState(0);

    const increaseCount = () => {
        setCounter((c) => c + 1);
    };
    const decreaseCount = () => {
        setCounter((c) => c - 1);
    };
    const resetCount = () => {
        setCounter(0);
    };

    return (
        <>
            <h1> Welcome to matrix</h1>
            <p>Counter: {counter}</p>
            <div class="buttons">
                <button onClick={increaseCount}>Increase</button>
                <button onClick={decreaseCount}>Decrease</button>
                <button onClick={resetCount}>Reset</button>
            </div>
        </>
    );
}

export default Counter;
