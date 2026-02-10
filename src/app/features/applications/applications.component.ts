import {Component, OnInit} from '@angular/core';
import {JobItemComponent} from "../job-item/job-item.component";
import {Application} from '../../shared/models/application.model';

@Component({
  selector: 'app-applications',
    imports: [
        JobItemComponent
    ],
  templateUrl: './applications.component.html',
  styleUrl: './applications.component.css',
})
export class ApplicationsComponent implements OnInit {

  applications! : Application;

  ngOnInit() {
  }

}
