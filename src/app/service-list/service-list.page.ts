import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-service-list',
  templateUrl: './service-list.page.html',
  styleUrls: ['./service-list.page.scss'],
  standalone: true,
  imports: [IonicModule, RouterModule, CommonModule, FormsModule]
})
export class ServiceListPage implements OnInit {

  services: any[] = [];

  home = [
    { name: 'Plumber', desc: 'Fix leaks, taps & pipelines', img: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7' },
    { name: 'Electrician', desc: 'Wiring, switches & repairs', img: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780' },
    { name: 'Carpenter', desc: 'Furniture & wood work', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e' },
    { name: 'AC Repair', desc: 'Installation & servicing', img: 'https://images.unsplash.com/photo-1581574203171-0b1a5b6c6c4f' },
    { name: 'Home Cleaning', desc: 'Deep cleaning services', img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952' },
    { name: 'Pest Control', desc: 'Remove insects & termites', img: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4' }
  ];

  wellness = [
    { name: 'Salon at Home', desc: 'Haircut, facial, waxing', img: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2' },
    { name: 'Spa & Massage', desc: 'Relaxation therapies', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874' },
    { name: 'Makeup Artist', desc: 'Wedding & event makeup', img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9' },
    { name: 'Fitness Trainer', desc: 'Personal home workouts', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b' },
    { name: 'Yoga Instructor', desc: 'Private yoga sessions', img: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3' },
    { name: 'Physiotherapy', desc: 'Rehabilitation therapy', img: 'https://images.unsplash.com/photo-1580281658629-47d3dfc6c89c' }
  ];

  transport = [
    { name: 'Bike Ride', desc: 'Quick short trips', img: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc' },
    { name: 'Auto Ride', desc: 'Affordable travel', img: 'https://images.unsplash.com/photo-1599423300746-b62533397364' },
    { name: 'Cab Booking', desc: 'Comfortable rides', img: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c' },
    { name: 'Parcel Delivery', desc: 'Send packages fast', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d' },
    { name: 'Car Rental', desc: 'Self drive cars', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70' },
    { name: 'Movers & Packers', desc: 'House shifting help', img: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115' }
  ];

  professional = [
    { name: 'Photographer', desc: 'Events & shoots', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32' },
    { name: 'Event Planner', desc: 'Party & wedding planning', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622' },
    { name: 'Home Tutor', desc: 'Private teaching', img: 'https://images.unsplash.com/photo-1584697964403-3e14b3a9e62f' },
    { name: 'Mechanic', desc: 'Car & bike repair', img: 'https://images.unsplash.com/photo-1515923256482-1c04580b477c' },
    { name: 'Laundry Service', desc: 'Wash & iron clothes', img: 'https://images.unsplash.com/photo-1581579185169-5d06c1b6df9b' }
  ];

  pets = [
    { name: 'Pet Grooming', desc: 'Bathing & hygiene care', img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee' },
    { name: 'Dog Walking', desc: 'Daily pet walking', img: 'https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8' },
    { name: 'Pet Training', desc: 'Behavior training', img: 'https://images.unsplash.com/photo-1598137261233-4a8b2b0d8c4f' },
    { name: 'Vet Consultation', desc: 'Doctor at home', img: 'https://images.unsplash.com/photo-1583511655826-05700442b31b' },
    { name: 'Pet Boarding', desc: 'Safe stay for pets', img: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b' }
  ];

  repair = [
    { name: 'Mobile Repair', desc: 'Screen & battery fix', img: 'https://images.unsplash.com/photo-1517336714739-489689fd1ca8' },
    { name: 'Laptop Repair', desc: 'Hardware & software', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475' },
    { name: 'TV Repair', desc: 'LED/LCD service', img: 'https://images.unsplash.com/photo-1593784991095-a205069470b6' },
    { name: 'Washing Machine', desc: 'Machine repair', img: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1' },
    { name: 'Refrigerator', desc: 'Cooling repair', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c' },
    { name: 'RO Service', desc: 'Water purifier service', img: 'https://images.unsplash.com/photo-1626808642875-0aa545482dfb' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    const type = this.route.snapshot.paramMap.get('category');

    if (type === 'wellness') this.services = this.wellness;
    else if (type === 'transport') this.services = this.transport;
    else if (type === 'professional') this.services = this.professional;
    else if (type === 'pets') this.services = this.pets;
    else if (type === 'repair') this.services = this.repair;
    else this.services = this.home;
  }

  openBooking(service: string) {
    this.router.navigate(['/book', service]);
  }

  ngOnInit() {}

}