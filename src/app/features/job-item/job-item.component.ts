import {Component, Input} from '@angular/core';
import {Job} from '../../shared/models/job.model';

@Component({
  selector: 'app-job-item',
  imports: [],
  templateUrl: './job-item.component.html',
  styleUrl: './job-item.component.css',
})
export class JobItemComponent {
  @Input() job! : Job;

}
