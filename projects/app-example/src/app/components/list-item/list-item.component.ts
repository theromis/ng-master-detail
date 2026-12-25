import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-list-item',
  templateUrl: './list-item.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./list-item.component.scss']
})
export class ListItemComponent implements OnInit {

  @Input() public title = 'No title';
  @Input() public subtitle = 'No subtitle';
  @Input() public description = 'No description';
  @Input() public isSelected = false;

  constructor() { }

  ngOnInit() {}

}
