import { Injectable } from '@angular/core';
import { conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  list: conference[] = [
    {
      id: 1,
      title: 'conference Angular',
      description: 'Angular',
      date: '12-06-2003',
      nbrMax: 20,
      nbrReservation: 19,
      picture:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoxrJ9a_0-bYvmsYk47I-eTWxJ0B4hrPWY7feGeT2sGw&s=10',
    },
    {
      id: 2,
      title: 'conference ReactJS',
      description: 'ReactJS',
      date: '25-07-2003',
      nbrMax: 15,
      nbrReservation: 11,
      picture:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvWFWxYHGVco9w58fjAOXQB0uu2oHi_yw2DGIVeZ0edg&s=10',
    },
  ];
}
