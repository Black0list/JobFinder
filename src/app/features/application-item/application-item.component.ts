import {Component, Input, Output, EventEmitter} from '@angular/core';
import {Application} from '../../shared/models/application.model';
import {FormsModule} from '@angular/forms';
import {TitleCasePipe} from '@angular/common';

@Component({
  selector: 'app-application-item',
  imports: [FormsModule, TitleCasePipe],
  templateUrl: './application-item.component.html',
  styleUrl: './application-item.component.css',
})
export class ApplicationItemComponent {
  @Input() app!: Application;
  @Output() delete = new EventEmitter<number>();
  @Output() statusChange = new EventEmitter<{ id: number; status: string }>();

  statuses = ['pending', 'accepted', 'rejected'];

  onDelete() {
    this.delete.emit(this.app.id);
  }

  onStatusChange(newStatus: string) {
    this.statusChange.emit({ id: this.app.id, status: newStatus });
  }
}
