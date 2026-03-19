import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [IonicModule, ExploreContainerComponent, CommonModule]
})
export class Tab2Page {
bookings = [
    {
      service:'Deep House Cleaning',
      provider:'Arun Blunder',
      rating:'4.9',
      date:'12 Oct 2023, 10:00 AM',
      price:1200,
      status:'Completed',
      img:'assets/p1.jpg'
    },
    {
      service:'Plumbing Repair',
      provider:'Mukesh Momo',
      rating:'4.7',
      date:'05 Oct 2023, 02:30 PM',
      price:850,
      status:'Cancelled',
      img:'assets/p2.jpg'
    },
    {
      service:'Electrical Inspection',
      provider:'Dinesh Doodlez',
      rating:'5.0',
      date:'28 Sep 2023, 09:00 AM',
      price:1500,
      status:'Completed',
      img:'assets/p3.jpg'
    }
  ];
  constructor() {}

}
