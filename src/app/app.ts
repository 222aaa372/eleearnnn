import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { MainLayoutComponent } from './components/layout/main-layout.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HttpClientModule, MainLayoutComponent],
  template: `<router-outlet></router-outlet>`,
  styleUrl: './app.css'
})
export class App {}
