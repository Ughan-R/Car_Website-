import { RedirectCommand, Routes } from '@angular/router';
import { Maincontent } from './maincontent';
import { Homepage } from '../homepage/homepage';
import { Seperatecar } from '../seperatecar/seperatecar';


export let maincontentRoutes: Routes = [
  {
    path: '',
    component: Maincontent,
    children: [ 
      {path:'',redirectTo:'eachcar/id',pathMatch:'full'},
      { path: 'homepage', component: Homepage },
      {path:'eachcar/id',component:Seperatecar}
    ],
  },
];