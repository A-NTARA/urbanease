import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-book',
  templateUrl: './book.page.html',
  styleUrls: ['./book.page.scss'],
  standalone: true,
  imports: [IonicModule, RouterModule, CommonModule, FormsModule]
})
export class BookPage implements OnInit {
    serviceName:string='';

  constructor( private route:ActivatedRoute) {
  this.serviceName = this.route.snapshot.paramMap.get('service') || '';
   }

  ngOnInit() {
  }

}
