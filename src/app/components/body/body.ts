import { Component } from '@angular/core';
import { Databinding } from '../databinding/databinding';
import { Directives } from '../directives/directives';
import { ProductList } from '../product-list/product-list';
import { UserList } from '../user-list/user-list';
import { Employeecurd } from '../employeecurd/employeecurd';
import { PipesDemo } from '../pipes-demo/pipes-demo';

@Component({
  selector: 'app-body',
  imports: [
   // Directives
    //ProductList
   //UserList
  // Employeecurd
  PipesDemo
  ],
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body {

}
