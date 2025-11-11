import axios from "axios";

const BASE_URL = "http://localhost:8080/api/employees";

// Get all employees
export const listEmployees = async () => {
    try {
        const response = await axios.get(BASE_URL);
        return response.data; // this should be an array of employees
    } catch (error) {
        console.error("Error fetching employees:", error);
        throw error;
    }
};

// Add a new employee
export const savedEmployee = async (employee) => {
    try {
        const response = await axios.post(BASE_URL, employee);
        return response.data;
    } catch (error) {
        console.error("Error saving employee:", error);
        throw error;
    }
};

// Get employee by ID
export const editEmployee = async (employeeId) => {
    try {
        const response = await axios.get(`${BASE_URL}/${employeeId}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching employee with ID ${employeeId}:`, error);
        throw error;
    }
};

// Update employee by ID
export const updateDataEmployee = async (employeeId, employee) => {
    try {
        const response = await axios.put(`${BASE_URL}/${employeeId}`, employee);
        return response.data;
    } catch (error) {
        console.error(`Error updating employee with ID ${employeeId}:`, error);
        throw error;
    }
};


// Delete employee by ID
export const deleteEmployee = async (employeeId) => {
    try {
        const response = await axios.delete(`${BASE_URL}/${employeeId}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting employee with ID ${employeeId}:`, error);
        throw error;
    }
};
