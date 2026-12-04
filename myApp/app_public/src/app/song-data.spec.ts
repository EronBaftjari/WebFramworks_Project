import { TestBed } from '@angular/core/testing';
import { SongData } from './song-data';

describe('SongData', () => {
  let service: SongData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SongData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
