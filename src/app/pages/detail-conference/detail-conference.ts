import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UpperCasePipe } from '@angular/common';
import { ConferenceService } from '../../services/conference-service';
import { conference } from '../../models/conference';

@Component({
  selector: 'app-detail-conference',
  imports: [UpperCasePipe],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {
  conference?: conference;

  constructor(
    private conferenceService: ConferenceService,
    private currentRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    // L'id de l'URL est une chaîne : on le convertit en nombre
    const id = Number(this.currentRoute.snapshot.params['id']);
    console.log('id =', id);

    this.conference = this.conferenceService.list.find((conf) => conf.id === id);
    console.log('conference =', this.conference);
  }
}
