import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice1 } from '../homepage/apicall1/apiservice1';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-popularcar',
  imports: [CommonModule],
  templateUrl: './popularcar.html',
  styleUrl: './popularcar.scss',
})
export class Popularcar {

  // cardetailsinfo = [];
cardetailsinfo: any[] = [];
  constructor(private cardetailservice:Apiservice1 , private crd:ChangeDetectorRef){}

  ngOnInit(){
    this.getcardetails();
  }
  getcardetails(){
    this.cardetailservice.getcarurl().subscribe({
      next:(data:any)=>{
        this.cardetailsinfo = data;
        this.crd.detectChanges();
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
}
