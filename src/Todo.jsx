import React, { useState } from "react";

const Todo = () => {
  const [todo, setTodo] = useState("");
  const [data, setData] = useState([]);

  // Add todo
  const handleSubmit = (e) => {
    e.preventDefault();
    if (todo.trim() === "") return;

    setData([
      ...data,
      { text: todo, completed: false }
    ]);

    setTodo("");
  };

  // Delete todo
  const handleDelete = (index) => {
    setData(data.filter((_, i) => i !== index));
  };

  // Toggle complete
  const toggleComplete = (index) => {
    setData(
      data.map((item, i) =>
        i === index
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md border border-white/10 rounded-2xl p-6">

        <h1 className="text-3xl font-semibold text-center mb-6">
          Todo App
        </h1>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Add a task..."
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="
              flex-1 bg-black border border-white/10 rounded-xl
              px-4 py-2 placeholder-gray-500
              focus:outline-none focus:border-white/30
            "
          />
          <button
            type="submit"
            className="
              px-4 py-2 rounded-xl
              bg-white/10 border border-white/10
              hover:bg-white/20 transition
            "
          >
            Add
          </button>
        </form>

        {/* Todo List */}
        <ul className="space-y-3">
          {data.map((item, index) => (
            <li
              key={index}
              className="
                flex items-center justify-between
                border border-white/10 rounded-xl
                px-4 py-2
              "
            >
              <div className="flex items-center gap-3">
                {/* Complete Checkbox */}
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleComplete(index)}
                  className="accent-green-500"
                />

                <span
                  className={`
                    text-sm
                    ${item.completed ? "line-through text-gray-500" : ""}
                  `}
                >
                  {item.text}
                </span>
              </div>

              {/* Delete */}
              <button
                onClick={() => handleDelete(index)}
                className="text-red-400 hover:text-red-300 text-xs"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
};

export default Todo;
