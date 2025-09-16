import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { landingPageComponent } from './landingPage/landingpage';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, landingPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Sakura');
}
