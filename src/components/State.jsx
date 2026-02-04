    import { useState } from "react";

    export default function State() {
    const [number, setNumber] = useState(10);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 space-y-6">
        <h1 className="text-5xl font-bold text-gray-800">{number}</h1>
        <div className="flex space-x-4">
            <button onClick={() => setNumber(number + 1)} className="px-6 py-2 bg-green-500 text-white rounded-xl shadow-md hover:bg-green-600 transition">+1</button>
            <button onClick={() => setNumber(number - 1)} className="px-6 py-2 bg-red-500 text-white rounded-xl shadow-md hover:bg-red-600 transition">-1</button>
        </div>
        </div>
    );
    }
