import { Component} from '@angular/core';
import { FormsModule} from '@angular/forms';
@Component({
  selector: 'app-databinding',
  imports: [FormsModule],
  templateUrl: './databinding.html',
  styleUrl: './databinding.css',
})
export class Databinding {
    flag:boolean = false;
    message:string="";
    selectedState:string = "";
    counter:number = 0;
    value1:number = 0;
    value2:number = 0;
    result:number=0;
    operator:string="";
    hideOrShow() {
      this.flag = !this.flag;
   }

   increment= () => {
      this.counter = this.counter+1;
   }
   decrement = () => {
      this.counter = this.counter-1;
   }
   reset = () => {
     this.counter = 0;
   }
    onChange(value: any) {
        this.operator = value.target.value;
        if(this.operator== '+'){
          this.result = this.value1 + this.value2;
        } else if(this.operator == '-'){
           this.result = (this.value1) - (this.value2);
        }else if(this.operator == '*'){
           this.result = (this.value1) * (this.value2);
        }
    }
}
