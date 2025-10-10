import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { Example01InterpolationComponent } from './example01-interpolation/example01-interpolation.component';
import { Example02PropertyBindingComponent } from './example02-property-binding/example02-property-binding.component';
import { Example03EventBildingComponent } from './example03-event-bilding/example03-event-bilding.component';
import { Example04TwoWayDataBildingComponent } from './example04-two-way-data-bilding/example04-two-way-data-bilding.component';
import { NgifComponent } from './example06-directives/ngif/ngif.component';
import { NgforComponent } from './example06-directives/ngfor/ngfor.component';
import { NgswitchComponent } from './example06-directives/ngswitch/ngswitch.component';

@NgModule({
  declarations: [
    AppComponent,
    Example01InterpolationComponent,
    Example02PropertyBindingComponent,
    Example03EventBildingComponent,
    Example04TwoWayDataBildingComponent,
    NgifComponent,
    NgforComponent,
    NgswitchComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
