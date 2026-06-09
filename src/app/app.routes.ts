import { Routes } from '@angular/router';

import { Activites } from './activites/activites';

export const routes: Routes = [

    {
path:'activity',
component: Activites
},

{
path:'',
redirectTo:'activity',
pathMatch :'full'
}
];
