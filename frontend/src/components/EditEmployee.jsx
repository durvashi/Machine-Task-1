import React, {useState} from "react";
import axios from "axios";

const API = "http://localhost:5000/api/employees";

export default function EditEmployee({employee, refresh, cancel}){
    const [form, setForm] = useState(employee);

    const handleSubmit = async (e) => {
        e.preventDefault();

        await axios.put(`${API}/${employee._id}`, form);
        refresh();
        cancel();
    };

    return(
        <tr>
            <td className="border p-2">
                <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.name})}
                    className="border p-1 w-full"
                />
            </td>
            <td>
                <input
                    type="text"
                    value={form.role}
                    onChange={(e) => setForm({...form, role: e.target.role})}
                    className="border p-1 w-full"
                />
            </td>
            <td>
                <input
                    type="number"
                    value={form.salary}
                    onChange={(e) => setForm({...form, salary: e.target.value})}
                    className="border p-1 w-full"
                />
            </td>
            <td className="border p-2">
                <button 
                    onClick={handleSubmit}
                    className="bg-green-500 px-2 py-1 mr-2 text-white runded"
                >
                    Save
                </button>
                <button 
                    onClick={cancel}
                    className="bg-gray-500 px-2 py-1 text-white rounded"
                >
                    Cancel
                </button>
            </td>
        </tr>
    )
}