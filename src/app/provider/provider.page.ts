import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-provider',
  templateUrl: './provider.page.html',
  styleUrls: ['./provider.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ProviderPage {

  providers = [
    {
      name:'Mowgli Sharma',
      rating:'4.9',
      reviews:123,
      time:'Arrives in 15 min',
      image:'assets/p4.jpg',
      desc:'Specializes in deep cleaning and organizing.'
    },
    {
      name:'Jockey Garg',
      rating:'4.8',
      reviews:96,
      time:'Arrives in 20 min',
      image:'assets/person5.jpg',
      desc:'Expert in home repairs and maintenance.'
    },
    {
      name:'Phool Singh',
      rating:'4.7',
      reviews:150,
      time:'Arrives in 25 min',
      image:'assets/p6.jpg',
      desc:'Experienced in pet care and grooming.'
    }
  ];

  constructor(private router:Router){}

  selectProvider(provider:any){
    this.router.navigate(['/checkout', provider.name]);
  }

}
