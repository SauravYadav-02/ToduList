import { useEffect, useState } from "react";

export const Head = () => {
    const [inputValue, setInputValue] = useState("");
    const [task, setTask] = useState([]);
    const [dateTime, setDateTime] = useState("");

    const handleInputChange = (value) => {
        setInputValue(value);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();

        if (!inputValue) return;

        if (task.includes(inputValue)) {
            alert("Task already exists");
            setInputValue("");
            return;
        }

        setTask((prev) => [...prev, inputValue]);
        setInputValue("");
    };


    const handleDeleteTodo = (value) =>{
        const updateTodu = task.filter((curtask) => curtask !== value);
        setTask(updateTodu)
    }


    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const formattedDate = now.toLocaleDateString();
            const formattedTime = now.toLocaleTimeString();
            setDateTime(`${formattedDate} - ${formattedTime}`);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="bg-gradient-to-r from-pink-500 to-purple-500 min-h-screen">
            <header>
                <h1 className="text-center pt-2 font-extrabold text-3xl">
                    Todo List
                </h1>

                <h2 className=" text-center pt-2 font-extrabold text-2xl">{dateTime}</h2>
            </header>

            <section className="text-center pt-11 font-medium text-2xl">
                <form
                    className="flex justify-center gap-6"
                    onSubmit={handleFormSubmit}>

                    <input
                        type="text"
                        className="border-2 border-black bg-orange-200 rounded px-2"
                        autoComplete="off"
                        value={inputValue}
                        onChange={(e) => handleInputChange(e.target.value)} />

                    <button
                        type="submit"
                        className="bg-blue-400 px-4 rounded-2xl hover:bg-red-400 hover:text-white">
                        Add Task
                    </button>
                </form>
            </section>

            <section className="mt-6">
                <ul className="flex flex-col items-center gap-3">
                    {task.map((currentTodo) => (
                        <li
                            key={currentTodo}
                            className="bg-white px-4 py-2 rounded flex justify-between items-center w-full max-w-lg">

                            <span className="font-medium">{currentTodo}</span>


                            <div className="flex gap-3">
                                <button className="bg-green-800 text-white px-3 py-1 rounded-lg hover:bg-green-600">
                                    Check
                                </button>

                                <button className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-500" onClick={ ()=> handleDeleteTodo(currentTodo)}>
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

        </section>
    );
};
