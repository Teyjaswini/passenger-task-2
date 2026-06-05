import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PassengerCardComponent } from './passenger/passenger-card/passenger-card.component';
import { PassengerDashboardComponent } from './passenger/passenger-dashboard/passenger-dashboard.component';
import { PassengerCountComponent } from './passenger/passenger-count/passenger-count.component';
import { GetConfirmComponent } from './passenger/get-confirm/get-confirm.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from './material/material.module';

@NgModule({
  declarations: [
    AppComponent,
    PassengerCardComponent,
    PassengerDashboardComponent,
    PassengerCountComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
