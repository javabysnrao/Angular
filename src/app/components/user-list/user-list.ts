import { Component } from '@angular/core';
import userData from './users';
@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  userArray = userData;
}
