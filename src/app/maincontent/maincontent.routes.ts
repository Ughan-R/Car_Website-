import { RedirectCommand, Routes } from '@angular/router';
import { Maincontent } from './maincontent';
import { Homepage } from '../homepage/homepage';
import { Seperatecar } from '../seperatecar/seperatecar';


export let maincontentRoutes: Routes = [
  {
    path: '',
    component: Maincontent,
    children: [ 
      {path:'',redirectTo:'homepage',pathMatch:'full'},
      { path: 'homepage', component: Homepage },
      // {path:'car',component:Seperatecar},
      {path:'car/:id',component:Seperatecar},
    ],
  }

];