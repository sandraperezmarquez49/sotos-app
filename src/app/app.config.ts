import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
const NO_NG_MODULES = importProvidersFrom([BrowserAnimationsModule,BrowserModule]);
export const appConfig: ApplicationConfig = {
  providers: [
    NO_NG_MODULES,
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes), 
    provideClientHydration()
  ]
};
