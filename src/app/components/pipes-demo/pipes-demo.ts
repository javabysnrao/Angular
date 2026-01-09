import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RemainingPipe } from '../../custom-pipes/remaining-pipe';
import { OrdinalPipe } from '../../custom-pipes/ordinal-pipe';
import { NumsortingPipe } from '../../custom-pipes/numsorting-pipe';
import { EmployeesearchPipe } from '../../custom-pipes/employeesearch-pipe';

@Component({
  selector: 'app-pipes-demo',
  imports: [
    CommonModule,
    FormsModule,
    RemainingPipe,
    OrdinalPipe,
    NumsortingPipe,
    EmployeesearchPipe
  ],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  username:string = "saHin teDUlkar";
  price:number =5000.00;
  dateobj = new Date();
  user = {name:'Raja',age:30,address:'Hyd'}

  keepOriginalOrder:any = () => 0;

  array = [10,20,30,40,50];

  msg1:string=''
  msg2:string=''

  num:number=0;

  numArray = [10,30,40,20,50];
  searchtext:string = '';
  employeeObjs = [
    {
        "id": 1,
        "employee_name": "Tiger Nixon",
        "employee_salary": "320800",
        "employee_age": "61",
        "profile_image": ""
    },
    {
        "id": 2,
        "employee_name": "Garrett Winters",
        "employee_salary": "170750",
        "employee_age": "63",
        "profile_image": ""
    },
    {
        "id": 3,
        "employee_name": "Ashton Cox",
        "employee_salary": "86000",
        "employee_age": "66",
        "profile_image": ""
    },
    {
        "id": 4,
        "employee_name": "Cedric Kelly",
        "employee_salary": "433060",
        "employee_age": "22",
        "profile_image": ""
    },
    {
        "id": 5,
        "employee_name": "Airi Satou",
        "employee_salary": "162700",
        "employee_age": "33",
        "profile_image": ""
    },
    {
        "id": 6,
        "employee_name": "Brielle Williamson",
        "employee_salary": "372000",
        "employee_age": "61",
        "profile_image": ""
    },
    {
        "id": 7,
        "employee_name": "Herrod Chandler",
        "employee_salary": "137500",
        "employee_age": "59",
        "profile_image": ""
    },
    {
        "id": 8,
        "employee_name": "Rhona Davidson",
        "employee_salary": "327900",
        "employee_age": "55",
        "profile_image": ""
    },
    {
        "id": 9,
        "employee_name": "Colleen Hurst",
        "employee_salary": "205500",
        "employee_age": "39",
        "profile_image": ""
    },
    {
        "id": 10,
        "employee_name": "Sonya Frost",
        "employee_salary": "103600",
        "employee_age": "23",
        "profile_image": ""
    }
]
}
