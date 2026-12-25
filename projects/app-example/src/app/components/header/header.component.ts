import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';
import { BreakpointService } from '@lib/master-detail';

@Component({
  standalone: false,
  selector: 'app-header',
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  public defaultTitle = 'No title';

  @Input() title = this.defaultTitle;
  @Input() showBack = false;
  @Input() backRoute = '../../';

  constructor(public breakpointService: BreakpointService) { }

  ngOnInit() { }

}
