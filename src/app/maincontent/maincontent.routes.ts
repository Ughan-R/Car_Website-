import { RedirectCommand, Routes } from '@angular/router';
import { Maincontent } from './maincontent';
import { Homepage } from '../homepage/homepage';


export let maincontentRoutes: Routes = [
  {
    path: '',
    component: Maincontent,
    children: [ 
      {path:'',redirectTo:'homepage',pathMatch:'full'},
      { path: 'homepage', component: Homepage },
    ],
  },
];