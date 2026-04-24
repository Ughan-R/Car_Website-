import { Routes } from '@angular/router';
import { Maincontent } from './maincontent/maincontent';
import { Testare } from './testare/testare';


export const routes: Routes = [
    {path:'', redirectTo:'maincontent',pathMatch:'full'},
    {path:'maincontent',loadChildren:()=>
        import('./maincontent/maincontent.routes').then(m=> m.maincontentRoutes)
    },
    {path:'testarea',component:Testare},
];
