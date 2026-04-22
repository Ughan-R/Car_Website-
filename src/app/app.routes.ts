import { Routes } from '@angular/router';
import { Maincontent } from './maincontent/maincontent';
import { Testare } from './testare/testare';

export const routes: Routes = [
    {path:'', redirectTo:'maincontent',pathMatch:'full'},
    {path:'maincontent',component:Maincontent},
    {path:'testarea',component:Testare}
];
