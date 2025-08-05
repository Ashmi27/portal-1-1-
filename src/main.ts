import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';  
import { appConfig } from './app/app.config';
import { provideRouter } from '@angular/router';


bootstrapApplication(App, appConfig)
.catch(err => console.error(err));
