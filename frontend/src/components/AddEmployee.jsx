import React, {useState} from "react";
import axios from "axios";

const API = "http://localhost:5000/api/employees";

export default function AddEmployee({refresh}) {
    const [form, setForm] = useState({name: "", role: "", salary: ""});

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post(API, form);
        setForm({name: "", role: "", salary: ""});
        refresh();
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2">
            <input
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                className="border p-2"
            />

            <input
                type="text"
                placeholder="Role"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value})}
                className="border p-2"
            />

            <input
                type="number"
                placeholder="Salary"
                value={form.salary}
                onChange={(e) => setForm({ ...form, salary: e.target.value})}
                className="border p-2"
            />

            <button className="bg-blue-500 px-4 py-2 text-white rounded">
                Add
            </button>
        </form>
    )
}