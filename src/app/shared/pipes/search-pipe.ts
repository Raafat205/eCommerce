import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(list: any[],search:string): any[] {
    if (!list || !search) return list;
    return list.filter(item=>{return item.name.toLowerCase().includes(search.toLowerCase())});
  }

}
