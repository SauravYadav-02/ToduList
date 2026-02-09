import { useEffect, useState } from "react";

export const ToduOject = () => {
  const [inputValue, setInputValue] = useState("");
  const [task, setTask] = useState([]);
  const [dateTime, setDateTime] = useState("");
  const [priority, setPriority] = useState("medium");

  // handle input text
  const handleInputChange = (value) => {
    setInputValue(value);
  };

  // submit form
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!inputValue) return;

    if (task.some((todo) => todo.text === inputValue)) {
      alert("Task already exists");
      setInputValue("");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      createdAt: new Date().toLocaleString(),
      priority: priority,
    };

    setTask((prev) => [...prev, newTodo]);
    setInputValue("");
    setPriority("medium");
  };

  // delete todo
  const handleDeleteTodo = (id) => {
    setTask(task.filter((todo) => todo.id !== id));
  };

  // toggle completed
  const handleToggleTodo = (id) => {
    setTask(
      task.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // date & time
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setDateTime(
        `${now.toLocaleDateString()} - ${now.toLocaleTimeString()}`
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-gradient-to-r from-pink-500 to-purple-500 min-h-screen p-4">
      <header>
        <h1 className="text-center pt-2 font-extrabold text-3xl">
          Todo List
        </h1>
        <h2 className="text-center pt-2 font-extrabold text-xl">
          {dateTime}
        </h2>
      </header>

      {/* FORM */}
      <section className="text-center pt-10">
        <form
          className="flex justify-center gap-4 flex-wrap"
          onSubmit={handleFormSubmit}
        >
          <input
            type="text"
            className="border-2 border-black bg-orange-200 rounded px-3 py-1"
            autoComplete="off"
            placeholder="Enter task"
            value={inputValue}
            onChange={(e) => handleInputChange(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border-2 border-black rounded px-2 py-1 bg-yellow-200"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button
            type="submit"
            className="bg-blue-500 px-4 py-1 rounded-xl text-white hover:bg-red-500"
          >
            Add Task
          </button>
        </form>
      </section>

      {/* TODO LIST */}
      <section className="mt-6">
        <ul className="flex flex-col items-center gap-3">
          {task.map((todo) => (
            <li
              key={todo.id}
              className="bg-white px-4 py-2 rounded flex justify-between items-center w-full max-w-xl"
            >
              <div>
                <p
                  className={`font-medium ${
                    todo.completed
                      ? "line-through text-gray-500"
                      : ""
                  }`}
                >
                  {todo.text}
                </p>

                <p className="text-sm text-gray-600">
                  {todo.createdAt}
                </p>

                <span
                  className={`text-sm font-semibold ${
                    todo.priority === "high"
                      ? "text-red-600"
                      : todo.priority === "medium"
                      ? "text-orange-600"
                      : "text-green-600"
                  }`}
                >
                  {todo.priority.toUpperCase()}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleToggleTodo(todo.id)}
                  className="bg-green-700 text-white px-3 py-1 rounded-lg hover:bg-green-600"
                >
                  Check
                </button>

                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-500"
                >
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



import { useEffect, useState } from "react";

export const Priority = () => {
  const [inputValue, setInputValue] = useState("");
  const [task, setTask] = useState([]);
  const [priority, setPriority] = useState("H");
  const [filter, setFilter] = useState("ALL");
  const [dateTime, setDateTime] = useState("");
  const [draggedTask, setDraggedTask] = useState(null);

  const priorityOrder = { H: 1, M: 2, L: 3 };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setDateTime(`${now.toLocaleDateString()} - ${now.toLocaleTimeString()}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Assign priorities based on position after drag
  const recalculatePriorities = (tasks) => {
    const total = tasks.length;
    return tasks.map((task, index) => {
      if (index < total / 3) return { ...task, priority: "H" };
      if (index < (2 * total) / 3) return { ...task, priority: "M" };
      return { ...task, priority: "L" };
    });
  };

  // ADD: sort by selected priority
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!inputValue) return;

    const isDuplicate = task.some((t) => t.text === inputValue);
    if (isDuplicate) {
      alert("Task already exists");
      setInputValue("");
      return;
    }

    const newTasks = [...task, { text: inputValue, priority }];

    // Sort by chosen priority when adding
    newTasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

    setTask(newTasks);
    setInputValue("");
    setPriority("H");
  };

  const handleDeleteTodo = (value) => {
    setTask(task.filter((t) => t.text !== value));
  };

  // DRAG FUNCTIONS
  const handleDragStart = (task) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // DROP: reorder and recalc priority
  const handleDrop = (targetTask) => {
    if (!draggedTask || draggedTask.text === targetTask.text) return;

    const updatedTasks = [...task];
    const draggedIndex = updatedTasks.findIndex(t => t.text === draggedTask.text);
    const targetIndex = updatedTasks.findIndex(t => t.text === targetTask.text);

    updatedTasks.splice(draggedIndex, 1);
    updatedTasks.splice(targetIndex, 0, draggedTask);

    const recalculated = recalculatePriorities(updatedTasks);

    setTask(recalculated);
    setDraggedTask(null);
  };

  const filteredTasks =
    filter === "ALL"
      ? task
      : task.filter((t) => t.priority === filter);

  return (
    <section className="bg-gradient-to-r from-pink-500 to-purple-500 min-h-screen">
      <header>
        <h1 className="text-center pt-2 font-extrabold text-3xl">Todo List</h1>
        <h2 className="text-center pt-2 font-bold text-xl">{dateTime}</h2>
      </header>

      {/* FORM */}
      <section className="text-center pt-11">
        <form className="flex flex-col items-center gap-4" onSubmit={handleFormSubmit}>
          <input
            type="text"
            className="border-2 border-black bg-orange-200 rounded px-2"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />

          <div className="flex gap-4">
            <label>
              <input type="radio" value="H" checked={priority === "H"} onChange={(e) => setPriority(e.target.value)} />
              High
            </label>
            <label>
              <input type="radio" value="M" checked={priority === "M"} onChange={(e) => setPriority(e.target.value)} />
              Medium
            </label>
            <label>
              <input type="radio" value="L" checked={priority === "L"} onChange={(e) => setPriority(e.target.value)} />
              Low
            </label>
          </div>

          <button className="bg-blue-400 px-4 rounded-xl">Add Task</button>
        </form>
      </section>

      {/* FILTER */}
      <section className="flex justify-center gap-4 mt-6">
        <button onClick={() => setFilter("H")} className="bg-red-600 text-white px-4 py-1 rounded">High</button>
        <button onClick={() => setFilter("M")} className="bg-yellow-500 px-4 py-1 rounded">Medium</button>
        <button onClick={() => setFilter("L")} className="bg-green-600 text-white px-4 py-1 rounded">Low</button>
        <button onClick={() => setFilter("ALL")} className="bg-black text-white px-4 py-1 rounded">All</button>
      </section>

      {/* LIST */}
      <section className="mt-6">
        <ul className="flex flex-col items-center gap-3">
          {filteredTasks.map((currentTodo) => (
            <li
              key={currentTodo.text}
              draggable
              onDragStart={() => handleDragStart(currentTodo)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(currentTodo)}
              className="bg-white px-4 py-2 rounded flex justify-between items-center w-full max-w-lg cursor-move"
            >
              <span>
                {currentTodo.text}
                <span className="ml-2 text-sm text-gray-600">
                  ({currentTodo.priority})
                </span>
              </span>
              <button
                className="bg-red-600 text-white px-3 py-1 rounded"
                onClick={() => handleDeleteTodo(currentTodo.text)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
};
