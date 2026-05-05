import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice1 {
    private carurl="https://69f2eaefb15130b973534f59.mockapi.io/carapi";
    private url = "https://69e714c268208c1debe848cd.mockapi.io/carwebsite/carinfomation"

  constructor(private http:HttpClient){}

  getcarinfo(){
    return this.http.get(this.url);
  }

  getcarurl(){
    return this.http.get(this.carurl);
  }
  getcardataById(id:string){
    return this.http.get(`${this.carurl}/${id}`);
  }
}
