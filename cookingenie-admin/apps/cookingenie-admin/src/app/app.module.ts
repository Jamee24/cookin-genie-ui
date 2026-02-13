import { BrowserModule } from '@angular/platform-browser';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { DatePipe } from '@angular/common';
import { appRoutes } from './app.routes';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { TokenInterceptor } from './token-interceptor';
import { ToastrModule } from 'ngx-toastr';
import { NgxSpinnerModule } from 'ngx-spinner';
import { RouterModule } from '@angular/router';
import { IdentityResolver } from '@cookingenie/utility';

// import { MaterialModule } from './material.module';
import { SharedModule } from './shared/shared.module';
// import { LayoutModule } from '@angular/cdk/layout';

const ImportModules = [
  ToastrModule.forRoot({
    preventDuplicates: false,
    maxOpened: 5,
    timeOut: 5000,
    closeButton: true,
    autoDismiss: true,
    // disableTimeOut: true
  }),
  NgxSpinnerModule,
];

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    RouterModule.forRoot(appRoutes, {
      initialNavigation: 'enabledBlocking',
    }),
    // MaterialModule
    HttpClientModule,
    SharedModule,
    // LayoutModule,
    ImportModules,
  ],
  providers: [
    IdentityResolver,
    DatePipe,
    { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true },
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent],
})
export class AppModule { }
