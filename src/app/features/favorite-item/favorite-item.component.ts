import {Component, Input, Output, EventEmitter} from '@angular/core';
import {Favorite} from '../../shared/models/favorite.model';

@Component({
  selector: 'app-favorite-item',
  imports: [],
  templateUrl: './favorite-item.component.html',
  styleUrl: './favorite-item.component.css',
})
export class FavoriteItemComponent {
  @Input() job!: Favorite;
  @Output() delete = new EventEmitter<string>();

  onDelete() {
    this.delete.emit(this.job.id);
  }
}
