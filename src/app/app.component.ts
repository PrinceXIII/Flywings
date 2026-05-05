import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,ButtonModule ],
  template: `
    <h1>Welcome to {{title}}!</h1>
    <p class="text-blue-600">hello </p>

    <h2 class="text-blue-600">enjoy your flight with us </h2>

    <div class="card flex justify-center">
        <p-button class="text-red-300  rounded-md p-2 bg-red-900 " label="Submit"/>
    </div>
   

    <router-outlet />
  `,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'flywings';
}
