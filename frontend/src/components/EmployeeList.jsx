import React, {useEffect, useState} from "react";
import axios from "axios";
import AddEmployee from "./AddEmployee";
import EditEmployee from "./EditEmployee";

const API = "http://localhost:5000/api/employees";

export default function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [editing, setEditing] = useState(null);

    const fetchEmployee = async () => {
        const res = await axios.get(API);
        setEmployees(res.data);
    };

    useEffect(() => {
        fetchEmployee();
    }, []);

    const deleteEmployee = async (id) => {
        await axios.delete(`${API}/${id}`);
        fetchEmployee();
    };

    return (
        <>
            <AddEmployee refresh={fetchEmployee} />

            <table className="border-collapse bollapse w-full mt-4">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Role</th>
                        <th className="border p-2">Salary</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((emp) => 
                    editing === emp._id ? (
                        <EditEmployee
                            key={emp._id}
                            employee={emp}
                            refresh={fetchEmployee}
                            cancel={()=> setEditing(null)}
                        />
                    ) : (
                        <tr key={emp._id}>
                            <td className="border p-2">{emp.name}</td>
                            <td className="border p-2">{emp.role}</td>
                            <td className="border p-2">{emp.salary}</td>
                            <td className="border p-2">
                                <button
                                    onClick={()=> setEditing(emp._id)}
                                    className="bg-yellow-500 px-2 py-1 mr-2 rounded text-white"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={()=> deleteEmployee(emp._id)}
                                    className="bg-red-500 px-2 py-1 rounded text-white"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    )
                    )}
                </tbody>
            </table>
        </>
    );
}

