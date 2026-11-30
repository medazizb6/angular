import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ConferenceService } from '../../services/conference-service';
import { conference } from '../../models/conference';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  /*title: string;
  state: boolean;
  constructor() {
    this.title = 'Home 4DAS 10';
    this.state = false;
  }
  ngOnInit(): void {

}
change(): void {
  this.title = 'Home 4DAS 9';
  this.state = true;
*/
  list: conference[];
  searchTitle: string;
  title: string;
  constructor(private confService: ConferenceService) {
    this.title = 'home';
  }
  ngOnInit(): void {
    this.list = this.confService.list;
  }
  participate(conf: conference): void {
    conf.nbrReservation++;
  }
  matchesSearch(title: string): boolean {
    if (!this.searchTitle || this.searchTitle.trim() === '') {
      return true;
    }
    return title.toLowerCase().includes(this.searchTitle.trim().toLowerCase());
  }
}
