import { Component } from '@angular/core';

import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-reserver',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="min-h-screen bg-blue-500 flex flex-col  items-center  ">
        
        
         <router-outlet></router-outlet>
    </div>
    

   
  `,
  styleUrl: './reserver.component.css'
})
export class ReserverComponent  {

    
}
