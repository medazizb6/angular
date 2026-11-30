import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './sharedcomponent/header/header';
import { Home } from './pages/home/home';
import { Footer } from './sharedcomponent/footer/footer';
import { List } from './pages/list/list';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header , Home , Footer, List],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Projet');
}
