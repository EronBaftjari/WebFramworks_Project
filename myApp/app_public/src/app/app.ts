import { Component, signal } from '@angular/core';
import { Features } from './features/features';   

@Component({
  selector: 'app-root',
  imports: [Features],          // lets app.html use <app-features>
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 
  protected readonly title = signal('Music App');
}
