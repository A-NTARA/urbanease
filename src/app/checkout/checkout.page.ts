import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule} from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.page.html',
  styleUrls: ['./checkout.page.scss'],
  standalone: true,
  imports: [IonicModule, RouterModule, CommonModule, FormsModule]
})
export class CheckoutPage implements OnInit {
providerName='';

  constructor(private route:ActivatedRoute) 
  { 
    this.providerName=this.route.snapshot.paramMap.get('name') || '';
  }

  ngOnInit() {  }

  serviceFee=85;
  tax=6.8;
  platform=2.5;

  get total(){
  return (this.serviceFee + this.tax + this.platform).toFixed(2);

}}
