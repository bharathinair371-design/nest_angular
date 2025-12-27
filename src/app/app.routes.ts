import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Service } from './pages/service/service';
import { Cyber } from './pages/cyber/cyber';
import { Data } from './pages/data/data';
import { Home } from './home/home';
import { Cloud } from './pages/cloud/cloud';
import { Consult } from './pages/consult/consult';



export const routes: Routes = [
    {path:'about',component:About},
    {path:'contact',component:Contact},
    {path:'service',component:Service},
    {path:'cyber',component:Cyber},
    {path:'data',component:Data},
    {path:'home',component:Home},
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
    {path:'cloud',component:Cloud},
    {path:'consult',component:Consult},
    
];
