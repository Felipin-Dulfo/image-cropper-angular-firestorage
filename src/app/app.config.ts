import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getStorage, provideStorage } from '@angular/fire/storage';

// const firebaseConfig = {
//   apiKey: "AIzaSyDR90ZyO1xjXW85fserVAOWbRdMKm1fwk8",
//   authDomain: "contact-card-list-app.firebaseapp.com",
//   projectId: "contact-card-list-app",
//   storageBucket: "contact-card-list-app.firebasestorage.app",
//   messagingSenderId: "45968319774",
//   appId: "1:45968319774:web:b2fb903381d193235e150f"
// };

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "contact-card-list-app", 
      appId: "1:45968319774:web:b2fb903381d193235e150f", storageBucket: "contact-card-list-app.firebasestorage.app", 
      apiKey: "AIzaSyDR90ZyO1xjXW85fserVAOWbRdMKm1fwk8", authDomain: "contact-card-list-app.firebaseapp.com", messagingSenderId: "45968319774" })), provideStorage(() => getStorage())
  ]
};
