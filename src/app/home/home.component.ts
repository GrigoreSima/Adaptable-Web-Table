import { Component } from '@angular/core';
import {AdaptableTableComponent} from '../adaptable-table/adaptable-table.component';

@Component({
  selector: 'app-home',
  imports: [
    AdaptableTableComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
