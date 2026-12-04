import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { SongData, Song } from '../song-data';

@Component({
  selector: 'app-song-list',
  imports: [],
  templateUrl: './song-list.html',
  styleUrl: './song-list.css',
})
export class SongList implements OnInit {
  private songData = inject(SongData);        // my service
  private cdr = inject(ChangeDetectorRef);    // used to refresh the page when data arrives

  songs: Song[] = [];                         // starts empty, no hardcoded data

  // ask the service for the songs from my API
  private async getSongs(): Promise<void> {
    try {
      this.songs = await this.songData.getSongs();
      console.log('Fetched songs:', this.songs);
      this.cdr.detectChanges();               // force Angular to show the new data
    } catch (error) {
      console.error('Error fetching songs:', error);
    }
  }

  // runs automatically when the component is ready
  ngOnInit(): void {
    this.getSongs();
  }
}
