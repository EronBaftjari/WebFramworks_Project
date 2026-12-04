import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

// shape of one song from my API
export class Song {
  _id!: string;
  title!: string;
  album!: string;
  lastListened!: string;
  played!: number;
}

@Service()
export class SongData {
  private http = inject(HttpClient);
  private apiBaseUrl = '/api'; // my Express API (same server, so it also works on Render)

  // get all songs from my API and return them as a Promise
  public async getSongs(): Promise<Song[]> {
    const url = `${this.apiBaseUrl}/songsList`;
    return firstValueFrom(this.http.get<Song[]>(url));
  }
}
