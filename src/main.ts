
import { bootstrapApplication } from '@angular/platform-browser';
<<<<<<< HEAD

=======
>>>>>>> origin/feature/movies
import {
  RouteReuseStrategy,
  provideRouter,
  withComponentInputBinding,
  withPreloading,
  PreloadAllModules,
} from '@angular/router';
<<<<<<< HEAD

import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';

import { provideFirebaseApp } from '@angular/fire/app';
import { initializeApp } from 'firebase/app';

import { provideAuth } from '@angular/fire/auth';
import { getAuth } from 'firebase/auth';

import { provideFirestore } from '@angular/fire/firestore';
import { getFirestore } from 'firebase/firestore';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { environment } from './environments/environment';
=======
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';
import { provideHttpClient } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
>>>>>>> origin/feature/movies

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
<<<<<<< HEAD

    provideIonicAngular(),

    provideRouter(
      routes,
      withPreloading(PreloadAllModules),
      withComponentInputBinding()
    ),

    // Firebase App
    provideFirebaseApp(() => initializeApp(environment.firebase)),

    // Firebase Authentication
    provideAuth(() => getAuth()),

    // Cloud Firestore
    provideFirestore(() => getFirestore()),
  ],
});
=======
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding()),
    provideHttpClient(),
  ],
});

>>>>>>> origin/feature/movies
