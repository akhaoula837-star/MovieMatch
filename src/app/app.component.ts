import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor() {}
}
//component li ykoun fih l-structure générale mta3 l-app, w ykoun fih l-router-outlet li ykoun fih les pages mta3 l-apps