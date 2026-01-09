import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numsorting',
})
export class NumsortingPipe implements PipeTransform {

  transform(numArray:any){
    return numArray.sort((a:any,b:any) => a-b) 
  }
}
