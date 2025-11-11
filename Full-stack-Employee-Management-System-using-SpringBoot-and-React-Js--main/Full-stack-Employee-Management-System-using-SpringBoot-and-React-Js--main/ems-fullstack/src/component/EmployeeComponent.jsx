import React, { useState, useEffect } from 'react';
import { savedEmployee, updateDataEmployee, editEmployee } from '../service/EmployeeService';
import '../style/employeeform.css';
import { useNavigate, useParams } from 'react-router-dom';

function EmployeeComponent() {
    const [employee, setEmployee] = useState({
        firstName: '',
        lastName: '',
        email: ''
    });
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { id } = useParams();

    // Fetch employee details if updating
    useEffect(() => {
        const fetchEmployee = async () => {
            if (id) {
                try {
                    const data = await editEmployee(id);
                    setEmployee(data);
                } catch (error) {
                    console.error("Error fetching employee:", error);
                    alert("Failed to fetch employee details.");
                }
            }
        };
        fetchEmployee();
    }, [id]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee(prev => ({ ...prev, [name]: value }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        const { firstName, lastName, email } = employee;

        if (!firstName.trim() || !lastName.trim() || !email.trim()) {
            alert("All fields are required!");
            return;
        }

        setLoading(true);
        try {
            if (id) {
                await updateDataEmployee(id, employee);
                alert("Employee updated successfully!");
            } else {
                await savedEmployee(employee);
                alert("Employee added successfully!");
            }
            navigate('/');
        } catch (error) {
            console.error("Error saving employee:", error);
            const message = error.response?.data?.message || "Failed to save employee. Please try again.";
            alert(message);
        } finally {
            setLoading(false);
        }
    };

    const pageTitle = id ? "Update Employee" : "Add Employee";

    return (
        <div className='st-ba'>
            <div className='container d-flex justify-content-center align-items-center'>
                <div className="text-center card card-top">
                    <div className='card-head'>
                        <h4 className='title'>{pageTitle}</h4>
                    </div>
                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <div className='form-group mb-3'>
                                <input
                                    type="text"
                                    name="firstName"
                                    placeholder='Enter First Name'
                                    value={employee.firstName}
                                    onChange={handleChange}
                                    className='form-control'
                                    required
                                />
                            </div>
                            <div className='form-group mb-3'>
                                <input
                                    type="text"
                                    name="lastName"
                                    placeholder='Enter Last Name'
                                    value={employee.lastName}
                                    onChange={handleChange}
                                    className='form-control'
                                    required
                                />
                            </div>
                            <div className='form-group mb-3'>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder='Enter Email'
                                    value={employee.email}
                                    onChange={handleChange}
                                    className='form-control'
                                    required
                                />
                            </div>
                            <button type="submit" className='btn btn-success' disabled={loading}>
                                {loading ? "Saving..." : "Save"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EmployeeComponent;
