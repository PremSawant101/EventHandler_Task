import React, { useEffect, useState } from "react";
import { Plus, Trash2, Edit3, CheckCircle2 } from "lucide-react";

export default function TodoTask() {
    const [text, setText] = useState("");
    const [state, setState] = useState([]);

    useEffect(() => {
        const old = JSON.parse(localStorage.getItem("todo")) || [];
        setState(old);
    }, []);

    useEffect(() => {
        localStorage.setItem("todo", JSON.stringify(state));
    }, [state]);

    function handleSubmit(e) {
        e.preventDefault();
        if (!text.trim()) return;
        setState([...state, text]);
        setText("");
    }

    function deleteBtn(id) {
        setState(state.filter((_, i) => i !== id));
    }

    function editBtn(id) {
        const updated = state.map((el, i) =>
            i === id ? prompt("Edit task", el) || el : el
        );
        setState(updated);
    }

    return (
        <div
            className="min-vh-100 d-flex align-items-center justify-content-center"
            style={{
                background: "linear-gradient(135deg,#f1f5f9,#e5e7eb)",
            }}
        >
            <div
                className="card border-0 shadow-lg"
                style={{
                    width: "420px",
                    borderRadius: "1.5rem",
                    backgroundColor: "#ffffff",
                    color: "#1f2937",
                }}
            >
                <div className="card-body p-4">
                    <h2 className="text-center fw-semibold mb-4 d-flex align-items-center justify-content-center gap-2">
                        <CheckCircle2 size={26} color="#10b981" />
                        Todo App
                    </h2>

                    <form onSubmit={handleSubmit} className="d-flex gap-2 mb-4">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Add new task"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            style={{
                                backgroundColor: "#f9fafb",
                                color: "#1f2937",
                                borderRadius: "0.75rem",
                                border: "1px solid #d1d5db",
                            }}
                        />
                        <button
                            type="submit"
                            className="btn d-flex align-items-center justify-content-center"
                            style={{
                                backgroundColor: "#10b981",
                                color: "#ffffff",
                                borderRadius: "0.75rem",
                                padding: "0 16px",
                            }}
                        >
                            <Plus size={20} />
                        </button>
                    </form>

                    <div className="d-flex flex-column gap-3">
                        {state.map((el, i) => (
                            <div
                                key={i}
                                className="d-flex justify-content-between align-items-center px-3 py-3"
                                style={{
                                    backgroundColor: "#f9fafb",
                                    borderRadius: "0.75rem",
                                    border: "1px solid #e5e7eb",
                                }}
                            >
                                <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>
                                    {el}
                                </span>
                                <div className="d-flex gap-2">
                                    <button
                                        onClick={() => editBtn(i)}
                                        className="btn btn-sm"
                                        style={{ color: "#2563eb" }}
                                    >
                                        <Edit3 size={16} />
                                    </button>
                                    <button
                                        onClick={() => deleteBtn(i)}
                                        className="btn btn-sm"
                                        style={{ color: "#dc2626" }}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}

                        {state.length === 0 && (
                            <p className="text-center text-muted mt-2">
                                No tasks added yet
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
