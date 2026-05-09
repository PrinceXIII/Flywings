import { Routes } from '@angular/router';
import { HomeComponent } from './composant/home/home.component';
import { ReserverComponent } from './composant/reserver/reserver.component';
import { DestinationComponent } from './composant/destination/destination.component';
import { InfoComponent } from './composant/info/info.component';
import { OptionComponent } from './composant/option/option.component';
import { ConfirmComponent } from './composant/confirm/confirm.component';
import { PaiementComponent } from './composant/paiement/paiement.component';
import { BilletComponent } from './composant/billet/billet.component';

export const routes: Routes = [
    {path:'Home', component : HomeComponent},
    {path:'Reserver', component : ReserverComponent,
        children : [
        {path:'Destinations', component : DestinationComponent},
        {path:'Infos', component : InfoComponent},
        {path:'Options', component : OptionComponent},
        {path:'Confirm', component : ConfirmComponent},
        {path:'Paiment', component : PaiementComponent},
        {path:'Billet', component : BilletComponent},
    ]},
     { path: '',   redirectTo: '/Home', pathMatch: 'full' },
];
