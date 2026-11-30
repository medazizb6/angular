import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { List } from './pages/list/list';
import { Notfound } from './pages/notfound/notfound';

export const routes: Routes = [
  {path:"home", component: Home},
  {path:"list", component: List},
  {path:"", redirectTo: "Home", pathMatch: "full"},
  {path:"**", component: Notfound},
];
