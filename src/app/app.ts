import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

import { Header } from './layout/header/header';

@Component({
  selector: 'app-root',
  imports: [Header, RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private _username: string = '';
  public isLoggedIn: boolean = false;

  public readonly IMG_PATH: string = 'img/';
  public imgFiles: string[] = ['goku.webp', 'piccolo.webp', 'puppy.jpg', 'vegeta.webp'];
  private imgIdx: number = 0;

  get username(): string {
    return this._username;
  }

  set username(username: string) {
    this._username = username;
  }

  get imgFile(): string {
    return this.IMG_PATH + this.imgFiles[this.imgIdx];
  }

  public onLogin(): void {
    if (this._username.trim() !== '') {
      this.isLoggedIn = true;
    }
  }

  public onSelectRandom(): void {
    this.imgIdx = Math.floor(Math.random() * this.imgFiles.length);
  }
}
