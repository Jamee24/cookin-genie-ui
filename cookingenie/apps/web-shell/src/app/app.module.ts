import { APP_INITIALIZER, ErrorHandler, NgModule } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { CookieService } from 'ngx-cookie-service';

import { ClickOutsideDirective, TokenInterceptor } from '@cookingenie/utility';
import { IconsComponent } from '@cookingenie/icons';
import { HeaderSearchComponent } from '@cookingenie/search';
import {
  authReducer,
  chefsReducer,
  DataStoreModule,
} from '@cookingenie/data-store';

import { AppComponent } from './app.component';
import { AppRouningDeclarations, appRoutes } from './app.routes';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { ToastrComponent } from '@cookingenie/toastr';
import { FloatingCartComponent } from '@cookingenie/card';
import { UiDialogModule } from '@cookingenie/dialog';
import { ButtonModule } from '@cookingenie/button';
import { ExitSurveyComponent } from '@cookingenie/exit-survey';
import { SpinnerComponent } from '@cookingenie/ui/spinner';
import * as Sentry from '@sentry/angular-ivy';
import { LocationDateOverlayComponent } from '@cookingenie/explore';
import { MyCartComponent } from '@cookingenie/my-cart';


const ImportModules = [
  IconsComponent,
  HeaderSearchComponent,
  ToastrComponent,
  ClickOutsideDirective,
  FloatingCartComponent,
  UiDialogModule,
  ButtonModule,
  ExitSurveyComponent,
  SpinnerComponent,
  LocationDateOverlayComponent,
  MyCartComponent,
];

@NgModule({
  declarations: [
    AppComponent,
    AppRouningDeclarations,
    HeaderComponent,
    FooterComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    RouterModule.forRoot(appRoutes, {
      initialNavigation: 'enabledBlocking',
    }),
    StoreModule.forRoot({ chefs: chefsReducer, auth: authReducer }),
    EffectsModule.forRoot([]), // Use the shared effects
    DataStoreModule, // Import your shared NgRx module
    StoreDevtoolsModule.instrument({
      maxAge: 25, // Retains last 25 states
      logOnly: false, // Restrict extension to log-only mode
    }),
    HttpClientModule,
    ImportModules,
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true },
    CookieService,
    // Instantiate an ErrorHandler provider that will automatically send JavaScript errors captured by Angular's error handler to Sentry.
    { provide: ErrorHandler, useValue: Sentry.createErrorHandler({ showDialog: true }) },
    // For performance monitoring
    { provide: Sentry.TraceService, deps: [Router] },
    //provideClientHydration()
  ],
  bootstrap: [AppComponent],
})
export class AppModule {
  constructor(trace: Sentry.TraceService) {
    // empty
  }
}
