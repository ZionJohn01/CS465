import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';
import { Router } from '@angular/router';
import {Observable } from 'rxjs';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrls: ['./trip-listing.css'],
})

export class TripListing implements OnInit {
  trips$: Observable<Trip[]> | undefined;
  message: string = '';

  constructor(
    private tripData: TripData,
    private router: Router 
  ) {
    console.log('trip-listing constructor');
  }
  
  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  private getStuff(): void {
    this.trips$ = this.tripData.getTrips();
  }

    ngOnInit(): void {
      console.log('ngOnInit');
      this.getStuff();
  }
}