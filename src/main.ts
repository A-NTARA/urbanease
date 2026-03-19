import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { register } from 'swiper/element/bundle';
register();
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { environment } from './environments/environment';

const firebaseConfig = {
  apiKey: "AIzaSyCkCHKEmpnm1QKd9kEF41yyYDfN6eFcO6E",
  authDomain: "urban-ease-da205.firebaseapp.com",
  projectId: "urban-ease-da205",
  storageBucket: "urban-ease-da205.firebasestorage.app",
  messagingSenderId: "434235596628",
  appId: "1:434235596628:web:c3f0a01331a29fef6432c1"
};

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth()),
  ],
});


