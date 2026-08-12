import "./App.css";
import { useState } from "react";

function App() {
    const [color, setColor] = useState("#364153");
    return (
        <div className="w-full h-screen duration-200 flex flex-col justify-center items-center">
            <div className="border-white border w-1/2 h-1/2 flex flex-col rounded-2xl">
                <h1
                    className="text-2xl text-center bg-gray-700 text-white py-2"
                    style={{ backgroundColor: color }}
                >
                    This is React color changing app
                </h1>
                <div
                    className="w-full h-full flex flex-wrap grow justify-center "
                    style={{ backgroundColor: color }}
                >
                    <div className="flex flex-wrap justify-center items-end gap-3 px-2 py-5">
                        <button
                            className="text-white bg-red-300  px-3 py-1 border-white border-2 rounded-xl"
                            onClick={() =>
                                setColor("oklch(80.8% 0.114 19.571)")
                            }
                        >
                            Red
                        </button>
                        <button
                            className="text-white bg-green-300  px-3 py-1 border-white border-2 rounded-xl"
                            onClick={() => setColor("#7bf1a8")}
                        >
                            Green
                        </button>
                        <button
                            className="text-white bg-blue-300  px-4 py-1 border-white border-2 rounded-xl"
                            onClick={() =>
                                setColor("oklch(80.9% 0.105 251.813)")
                            }
                        >
                            Blue
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
