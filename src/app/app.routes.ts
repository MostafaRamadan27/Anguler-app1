import { Routes } from '@angular/router';
import { Home } from './componant/home/home';
import { About } from './componant/about/about';
import { Contact } from './componant/contact/contact';
import { Footer } from './componant/footer/footer';
import { Protofolio } from './componant/protofolio/protofolio';

export const routes: Routes = [
    {
        path:'' , redirectTo: "home" , pathMatch:'full'
    },
    {
        path : "home" , component:Home
    },
    {
        path : "about" , component:About
    },
    {
        path:'contact' , component:Contact
    },
    {
        path:'protofolio' , component:Protofolio
    }
];

