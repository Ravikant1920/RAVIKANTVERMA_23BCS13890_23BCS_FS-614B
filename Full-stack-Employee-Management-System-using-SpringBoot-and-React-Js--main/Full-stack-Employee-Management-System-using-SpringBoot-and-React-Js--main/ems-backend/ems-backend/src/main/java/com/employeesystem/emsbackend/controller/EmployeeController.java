package com.employeesystem.emsbackend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.employeesystem.emsbackend.entity.Employee;
import com.employeesystem.emsbackend.repository.EmployeeRepository;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeController {

    @Autowired
    private EmployeeRepository employeeRepository;

    // Get all employees
    @GetMapping
    public List<Employee> getAllEmployees() { return employeeRepository.findAll(); }

    // Add new employee
    @PostMapping
    public Employee createEmployee(@RequestBody Employee employee) { return employeeRepository.save(employee); }

    // Update employee
    @PutMapping("/{id}")
    public Employee updateEmployee(@PathVariable Integer id, @RequestBody Employee empDetails) {
        Employee emp = employeeRepository.findById(id).orElseThrow();
        emp.setFirstName(empDetails.getFirstName());
        emp.setLastName(empDetails.getLastName());
        emp.setEmail(empDetails.getEmail());
        return employeeRepository.save(emp);
    }
// Get employee by ID
@GetMapping("/{id}")
public Employee getEmployeeById(@PathVariable Integer id) {
    return employeeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Employee not found with id " + id));
}

    // Delete employee
    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable Integer id) { employeeRepository.deleteById(id); }
}

