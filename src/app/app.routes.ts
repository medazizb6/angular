import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { List } from './pages/list/list';
import { Notfound } from './pages/notfound/notfound';
import {DetailConference} from './pages/detail-conference/detail-conference';

export const routes: Routes = [
  {path:"home", component: Home},
  {path:"list", component: List},
  {path:"", redirectTo: "Home", pathMatch: "full"},
  {path:"conference/:id", component: DetailConference},
  {path:"**", component: Notfound},
];
