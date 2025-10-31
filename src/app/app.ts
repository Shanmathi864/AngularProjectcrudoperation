import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    RouterLink
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
// export class App {
//   protected readonly title = 'Customer-CRUD Application';
// }
export class App {
  protected readonly title = signal('employee-httpclient-app');
}