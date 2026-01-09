import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'employeesearch',
})
export class EmployeesearchPipe implements PipeTransform {
  
  transform(employeeObjs:any[],searchtext:string){
    if(!searchtext){
      return employeeObjs;
    }
    searchtext = searchtext.toLowerCase();
    return employeeObjs.filter(e => e.id.toString().includes(searchtext) || e.employee_name.toLowerCase().includes(searchtext));
  }

}
