function Password() {
    let minLength = 8;
    let length = minLength;

    return (
        <div className="w-full h-1/2 flex flex-col justify-between bg-gray-700 px-3 py-5 gap-5 text-white border rounded-xs">
            <h1 className="bg-red-400 text-center text-2xl py-1 border rounded-xs">
                Password Generator
            </h1>
            <div className="flex justify-center gap-3 text-xl">
                <input
                    type="text"
                    className="bg-white text-black border border-white px-2 py-1.5 rounded-xs w-80"
                    id="copyPassword"
                ></input>
                <button className="px-5 py-1 rounded-lg bg-white text-black text-2xl">
                    Copy
                </button>
            </div>
            <div className="flex justify-center items-center gap-3">
                <div className="flex gap-2 justify-center items-center">
                    <input
                        type="range"
                        id="lengthPicker"
                        defaultValue={minLength}
                        min={8}
                        max={25}
                    ></input>
                    <label htmlFor="lengthPicker">Length: {length}</label>
                </div>
                <div>
                    <input type="checkbox" id="numberPicker"></input>
                    <label htmlFor="numberPicker">Numbers</label>
                </div>
                <div>
                    <input type="checkbox" id="characterPicker"></input>
                    <label htmlFor="characterPicker">Characters</label>
                </div>
            </div>
        </div>
    );
}

export default Password;
