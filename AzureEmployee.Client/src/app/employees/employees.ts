import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Employee } from '../models/employee';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employees.html',
  styleUrl: './employees.css'
})
export class Employees implements OnInit {

  private employeeService = inject(EmployeeService);

  employees: Employee[] = [];

  newEmployee = {
    name: '',
    email: '',
    department: ''
  };

  loading = false;
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.errorMessage = '';

    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching employees:', error);
        this.errorMessage = 'Unable to load employees.';
        this.loading = false;
      }
    });
  }

  addEmployee(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.newEmployee.name.trim() ||
      !this.newEmployee.email.trim() ||
      !this.newEmployee.department.trim()
    ) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }

    this.employeeService.addEmployee(this.newEmployee).subscribe({
      next: (employee) => {
        this.employees = [...this.employees, employee];

        this.successMessage = 'Employee added successfully!';

        this.newEmployee = {
          name: '',
          email: '',
          department: ''
        };
      },
      error: (error) => {
        console.error('Error adding employee:', error);
        this.errorMessage = 'Unable to add employee.';
      }
    });
  }
}