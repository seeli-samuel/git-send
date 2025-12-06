import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { NavbarComponent } from './commoncomponent/navbar/navbar.component';
import { FooterComponent } from './commoncomponent/footer/footer.component';
import { IphoneComponent } from './navigratingcomponent/iphone/iphone.component';
import { AndroidComponent } from './navigratingcomponent/android/android.component';
import { HelpComponent } from './navigratingcomponent/help/help.component';
import { CompanyComponent } from './navigratingcomponent/company/company.component';
import { SignInComponent } from './navigratingcomponent/sign-in/sign-in.component';
import { BannerComponent } from './welcome/banner/banner.component';
import { AndroidUserComponent } from './welcome/android-user/android-user.component';
import { MobilesecurityComponent } from './welcome/mobilesecurity/mobilesecurity.component';
import { SpywareComponent } from './welcome/spyware/spyware.component';
import { AboutComponent } from './welcome/about/about.component';
import { FindComponent } from './welcome/find/find.component';
import { LatestInsightComponent } from './welcome/latest-insight/latest-insight.component';

@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    PagenotfoundComponent,
    NavbarComponent,
    FooterComponent,
    IphoneComponent,
    AndroidComponent,
    HelpComponent,
    CompanyComponent,
    SignInComponent,
    BannerComponent,
    AndroidUserComponent,
    MobilesecurityComponent,
    SpywareComponent,
    AboutComponent,
    FindComponent,
    LatestInsightComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
