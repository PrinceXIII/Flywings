import { Component } from '@angular/core';

import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink ],
  template: `
    <nav class="flex flex-row justify-between w-screen p-4 border border-bottom shadow-lg  ">
       <a routerLink="Home"><h2 class="font-bold text-2xl ml-2">Flywings</h2> </a>
       <div>
        <a routerLink="Reserver">Reserver</a>
       </div>

       <div></div>

    </nav>
  `,
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

   
     

    
}
