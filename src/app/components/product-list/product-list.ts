import { Component } from '@angular/core';
import * as data from './products.json';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faStar,faRupee } from '@fortawesome/free-solid-svg-icons';
import {NgxPaginationModule} from 'ngx-pagination';
import Swal from 'sweetalert2';
import Snackbar from 'awesome-snackbar';
import { ZoominZoomout } from '../../custom-directives/zoomin-zoomout';

@Component({
  selector: 'app-product-list',
  imports: [
    FontAwesomeModule,
    NgxPaginationModule,
    ZoominZoomout
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  myProductsArray = (data as any).default;
  faStar = faStar;
  faRupee = faRupee;
  p:number = 1;
  searchText:string='';

  searchedResults: any = this.myProductsArray;
  searchProduct(searchvalue: any){
    return this.searchedResults.filter((item:any) => item.category.includes(searchvalue));
  }

  productAsc(){
    this.myProductsArray.sort((a:any, b:any) => a.price - b.price)
  }

  productDesc(){
    this.myProductsArray.sort((a:any, b:any) => b.price - a.price)
  }

  openSwetAlert(){
    Swal.fire("Hi","Hello","success");
  }

  openSnackBar(){
    new Snackbar('Helloooo, Good Morning',
      { position: 'top-center', theme: 'dark', timeout: 5000, actionText: 'X' }
    );
  }
}
