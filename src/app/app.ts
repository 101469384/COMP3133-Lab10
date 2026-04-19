import { Component } from '@angular/core';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Lab 10 - Multi Environment Angular App';
  envName = environment.name;
  production = environment.production;
  apiUrl = environment.apiUrl;
}