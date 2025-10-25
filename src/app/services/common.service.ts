import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  constructor() { }

  getSameValueOf(list: any[], key: string, value: any): number {
    let n = 0;
    for (let i in list) {
      if (list[i][key] === value) {
        n++;
      }
    }
    return n;
  }
}
