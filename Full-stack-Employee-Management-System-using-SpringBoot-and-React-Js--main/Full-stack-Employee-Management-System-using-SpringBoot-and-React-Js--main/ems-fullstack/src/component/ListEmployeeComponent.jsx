import React, { useState, useEffect } from 'react';
import { listEmployees, deleteEmployee } from '../service/EmployeeService';
import { useNavigate } from 'react-router-dom';

function ListEmployeeComponent() {
    const navigate = useNavigate();
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);

    // Fetch all employees
    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            setLoading(true);
            const data = await listEmployees();
            setEmployees(data);
        } catch (error) {
            console.error("Error fetching employees:", error);
            alert("Failed to fetch employees. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Navigation handlers
    const addEmployeeHandler = () => navigate('/add-employee');
    const updateEmployeeHandler = (id) => navigate(`/update-employee/${id}`);

    // Delete employee and refresh list
    const deleteEmployeeHandler = async (id) => {
        if (window.confirm("Are you sure you want to delete this employee?")) {
            try {
                setDeletingId(id);
                await deleteEmployee(id);
                alert("Employee deleted successfully!");
                fetchEmployees();
            } catch (error) {
                console.error("Error deleting employee:", error);
                alert("Failed to delete employee. Please try again.");
            } finally {
                setDeletingId(null);
            }
        }
    };

    return (
        <div className='container'>
            <h3 className='text-center mt-3'>List Of Employees</h3>
            <button className='btn btn-danger mb-2' onClick={addEmployeeHandler}>Add Employee</button>

            {loading ? (
                <p className="text-center">Loading employees...</p>
            ) : (
                <table className='table table-success table-striped table-bordered table-hover'>
                    <thead>
                        <tr className='text-center'>
                            <th scope="col">Id</th>
                            <th scope="col">First Name</th>
                            <th scope="col">Last Name</th>
                            <th scope="col">Email</th>
                            <th scope="col">Update</th>
                            <th scope="col">Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.length > 0 ? employees.map(emp => (
                            <tr key={emp.id} className='text-center'>
                                <td>{emp.id}</td>
                                <td>{emp.firstName}</td>
                                <td>{emp.lastName}</td>
                                <td>{emp.email}</td>
                                <td>
                                    <button
                                        className='btn btn-success'
                                        onClick={() => updateEmployeeHandler(emp.id)}
                                    >
                                        Update
                                    </button>
                                </td>
                                <td>
                                    <button
                                        className='btn btn-primary'
                                        onClick={() => deleteEmployeeHandler(emp.id)}
                                        disabled={deletingId === emp.id}
                                    >
                                        {deletingId === emp.id ? "Deleting..." : "Delete"}
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="6" className="text-center">No employees found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default ListEmployeeComponent;
