import { Component } from '@angular/core';
import * as empdata from './employees.json';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEdit, faEye, faTrash } from '@fortawesome/free-solid-svg-icons';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-employeecurd',
  imports: [FontAwesomeModule,FormsModule],
  templateUrl: './employeecurd.html',
  styleUrl: './employeecurd.css',
})
export class Employeecurd {
  emparray = (empdata as any).default;
  faEdit = faEdit;
  faEye = faEye;
  faTrash = faTrash;
  flag: boolean = false;
  emp = {
    id:'',
    employee_name:'',
    employee_salary:'',
    employee_age:''
  }
  edit(id: any) {
    alert(id);
  }
  view(id: any) {
    
  }
  delete(id: any) {
    const index = this.emparray.findIndex((e: any) => e.id === id);
    if (index !== -1) {
      confirm("Are you sure want to delete");
      this.emparray.splice(index, 1); // Removes 1 element starting at the found index
    }
  }
  addEmployee(){
    this.flag =true;
  }
  addNewEmployee(){
    this.emparray.push(this.emp);
    
  }
}
