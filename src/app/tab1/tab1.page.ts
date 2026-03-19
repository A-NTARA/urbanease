import { Component,CUSTOM_ELEMENTS_SCHEMA  } from '@angular/core';
import { IonicModule} from '@ionic/angular';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tab1',
  standalone:true,
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonicModule, RouterModule, ExploreContainerComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Tab1Page {
  constructor(private router:Router) {}

  openService(type:string){
  this.router.navigate(['/service-list', type]);
}
}
