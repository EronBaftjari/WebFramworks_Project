import { Component, signal } from '@angular/core';
import { Features } from './features/features';
import { SongList } from './song-list/song-list';   

@Component({
  selector: 'app-root',
  imports: [Features, SongList], // lets app.html use <app-features> and <app-song-list>
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 
  protected readonly title = signal('Music App');
}
