import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "clinic-5e0db", appId: "1:1019373835764:web:ea2fd8a7d062e70d9c95a1", storageBucket: "clinic-5e0db.firebasestorage.app", apiKey: "AIzaSyCTQduZIK7FXyNsHHEsrSyI-VourMomYP8", authDomain: "clinic-5e0db.firebaseapp.com", messagingSenderId: "1019373835764", measurementId: "G-DX7592BV3X"})), provideFirestore(() => getFirestore())
  ]
};
