// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http'; // Añadido para HttpClient
import 'wicg-inert/dist/inert';

import { Chart } from 'chart.js';  // Para M7 gráficos

//agregar iconos
import { addIcons } from 'ionicons';
import{
  lockClosedOutline,
  chevronDownOutline,
  searchCircleOutline,
  addOutline,
  addCircleOutline,
  saveOutline,
  alertCircleOutline,
  folderOpenOutline,
  cutOutline,
  constructOutline,
  trashOutline,
  createOutline,
  informationCircleOutline,
  eyeOutline,
  eyeOffOutline,

  personOutline,
  cardOutline,
  documentTextOutline,
  callOutline,
  carOutline,

  //Módulo 2
  archiveOutline,
  scaleOutline,
  boatOutline,
  fishOutline,
  barcodeOutline,
  carSportOutline,

  cellularOutline,
  analyticsOutline,
  eyedropOutline,

  libraryOutline,
  readerOutline,
  ellipsisHorizontalOutline,
  checkboxOutline,
  ellipsisVerticalOutline,
  listCircleOutline,
  receiptOutline,

  cubeOutline,

  desktopOutline,

  helpCircleOutline,

  logOutOutline,
  businessOutline,
  peopleOutline,
  checkmarkCircleOutline,
  bugOutline,
  layersOutline,
  enterOutline,
  trailSignOutline,
  bodyOutline,
  clipboardOutline,
  listOutline,
  statsChartOutline,
  colorFillOutline,
  gitNetworkOutline,

  snowOutline,
  trendingUpOutline,


  }from 'ionicons/icons';
  addIcons({
  'lock-closed-outline': lockClosedOutline,   
  'chevron-down-outline': chevronDownOutline,
  'search-circle-outline': searchCircleOutline,
  'add-outline': addOutline,
  'add-circle-outline': addCircleOutline,
  'save-outline': saveOutline,
  'alert-circle-outline': alertCircleOutline,
  'folder-open-outline': folderOpenOutline,
  'cut-outline': cutOutline,
  'construct-outline': constructOutline,
  'trash-outline': trashOutline,
  'create-outline': createOutline,
  'information-circle-outline': informationCircleOutline,
  'eye-outline': eyeOutline,
  'eye-off-outline': eyeOffOutline,
  'person-outline': personOutline,
  'card-outline': cardOutline,
  'document-text-outline': documentTextOutline,
  'call-outline': callOutline,
  'car-outline': carOutline,
  'archive-outline': archiveOutline,
  'scale-outline': scaleOutline,
  'boat-outline': boatOutline,
  'fish-outline': fishOutline,
  'barcode-outline': barcodeOutline,
  'car-sport-outline': carSportOutline,
  'cellular-outline': cellularOutline,
  'analytics-outline': analyticsOutline,
  'eyedrop-outline': eyedropOutline,
  'library-outline': libraryOutline,
  'reader-outline': readerOutline,
  'ellipsis-horizontal-outline': ellipsisHorizontalOutline,
  'checkbox-outline': checkboxOutline,
  'ellipsis-vertical-outline': ellipsisVerticalOutline,
  'list-circle-outline': listCircleOutline,
  'receipt-outline': receiptOutline,
  'cube-outline': cubeOutline,
  'desktop-outline': desktopOutline,
  'help-circle-outline': helpCircleOutline,
  'business-outline':businessOutline,
  'people-outline': peopleOutline,
  'checkmark-circle-outline': checkmarkCircleOutline,
  'bug-outline': bugOutline,
  'layers-outline': layersOutline,
  'enter-outline': enterOutline,
  'trail-sign-outline': trailSignOutline,
  'body-outline': bodyOutline,
  'clipboard-outline': clipboardOutline,
  'list-outline': listOutline,
  'log-out-outline': logOutOutline,
  'stats-chart-outline': statsChartOutline,
  'color-filter-outline': colorFillOutline,
  'git-network-outline': gitNetworkOutline,
  'snow-outline': snowOutline,
  'trending-up-outline': trendingUpOutline
  });

  //fin agregar iconos

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideHttpClient() // Añadido para HttpClient
  ],
});