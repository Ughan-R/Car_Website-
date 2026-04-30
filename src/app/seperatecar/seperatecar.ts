import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice1 } from '../homepage/apicall1/apiservice1';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Route } from '@angular/router';

// interface apicardata{
//   carname: string;
// }
@Component({
  selector: 'app-seperatecar',
  imports: [CommonModule],
  templateUrl: './seperatecar.html',
  styleUrl: './seperatecar.scss',
})
export class Seperatecar {

  constructor(private carservice:Apiservice1, private route:ActivatedRoute , private crd:ChangeDetectorRef){}

 cardetails = [];
  ngOnInit(){

  }

  cardetailscall(){
    this.route.params.subscribe(params =>{
      const id = params['id'];

      this.carservice.getcardataById(id).subscribe({
        next:(data:any)=>{
          this.cardetails = data;
          this.crd.detectChanges();
        },
        error:(err)=>{
          return false;
        }
      });
    });
  }

  // datacarcall(){
  //   this.carservice.getcardataById().subscribe
  // }
}
