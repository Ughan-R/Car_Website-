import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice1 } from '../homepage/apicall1/apiservice1';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Route } from '@angular/router';

export interface apicardata {
    id:string,
    carname: string,
    carimagetop: string,
    carengin: string,
    carinterior: string,
    // cardetails: {

    // },
    cardescription: string,
    carfrontimage:string,
  }
@Component({
  selector: 'app-seperatecar',
  imports: [CommonModule],
  templateUrl: './seperatecar.html',
  styleUrl: './seperatecar.scss',
})
export class Seperatecar {

  constructor(private carservice:Apiservice1, private route:ActivatedRoute , private crd:ChangeDetectorRef){}

 cardetails!:apicardata;

  ngOnInit(){
    this.cardetailscall();
  }

  cardetailscall(){
    this.route.params.subscribe(params =>{
      const id = params['id'];
      // console.log('car id:',id);

      this.carservice.getcardataById(id).subscribe({
        next:(data:any)=>{
          this.cardetails = data;
          this.crd.detectChanges();
          console.log(this.cardetails);
        },
        error:(err)=>{
          console.error(err);
          return false;
        }
      });
    });
  }

}
