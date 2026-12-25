import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { BreakpointService } from '../../services';

@Component({
  standalone: false,
  selector: 'lib-master-detail',
  templateUrl: './master-detail.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./master-detail.component.scss']
})
export class MasterDetailComponent implements OnInit {

  private isOutletActive = false;

  constructor(public breakpoints: BreakpointService) { }

  ngOnInit() { }

  onOutletActivated($event) {
    // Primarily here for debugging...
    this.isOutletActive = true;
  }

  onOutletDeactivated($event) {
    // Primarily here for debugging...
    this.isOutletActive = false;
  }

}
