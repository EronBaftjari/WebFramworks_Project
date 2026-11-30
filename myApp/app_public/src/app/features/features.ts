import { Component } from '@angular/core';

// small component that lists what the app can do
@Component({
  selector: 'app-features',
  imports: [],
  templateUrl: './features.html',
  styleUrl: './features.css'
})
export class Features {
  // list of features, shown with @for in features.html
  features: string[] = [
    'Register an account (password is hashed and salted)',
    'Log in securely with Passport',
    'See your songs, their album and how many times you played them',
    'See when you last listened to each song'
  ];
}
