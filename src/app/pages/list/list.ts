import { Component } from '@angular/core';
import { ConferenceService } from '../../services/conference-service';
import { conference } from '../../models/conference';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  list: conference[];
  constructor(private confService: ConferenceService) {
  }
  ngOnInit() {
    this.list=this.confService.list;
    console.log(this.list);
  }
}
