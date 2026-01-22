import React, { useState } from "react";

const Crud = () => {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  const handleAdd = () => {
    if (!input.trim()) return;

    if (editId !== null) {
      // UPDATE
      setItems(
        items.map((item) =>
          item.id === editId ? { ...item, text: input } : item
        )
      );
      setEditId(null);
    } else {
      // CREATE
      setItems([...items, { id: Date.now(), text: input }]);
    }

    setInput("");
  };

  const handleEdit = (item) => {
    setInput(item.text);
    setEditId(item.id);
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-[420px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
        
        <h2 className="text-white text-2xl font-semibold text-center mb-6">
          CRUD App
        </h2>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter item..."
            className="flex-1 bg-transparent border border-white/10 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-cyan-400 transition"
          />

          <button
            onClick={handleAdd}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold hover:opacity-90 transition"
          >
            {editId !== null ? "Update" : "Add"}
          </button>
        </div>

        {/* List */}
        <ul className="space-y-3 max-h-64 overflow-y-auto">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center bg-white/5 border border-white/10 rounded-lg px-4 py-2"
            >
              <span className="text-white">{item.text}</span>

              <div className="flex gap-3 text-sm">
                <button
                  onClick={() => handleEdit(item)}
                  className="text-cyan-400 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-400 hover:underline"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        {items.length === 0 && (
          <p className="text-gray-500 text-sm text-center mt-6">
            No items added yet
          </p>
        )}
      </div>
    </div>
  );
};

export default Crud;
