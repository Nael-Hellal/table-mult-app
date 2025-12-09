import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Header } from './component/header/header';
import { PageTableMult } from './page-table-mult/page-table-mult';
import { TableMultiplication } from './component/table-multiplication/table-multiplication';
import { Footer } from './component/footer/footer';

@NgModule({
  declarations: [
    App,
    Header,
    PageTableMult,
    TableMultiplication,
    Footer
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
