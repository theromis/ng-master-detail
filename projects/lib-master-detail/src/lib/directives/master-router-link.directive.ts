import { Directive, HostListener, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BreakpointService } from '../services';

@Directive({
  standalone: false,
  selector: ':not(a):not(area)[libMasterRouterLink]'
})
export class MasterRouterLinkDirective {

  /* -------------------------------------------- */
  /* NOTE: This directive is pretty simple, the   */
  /*       important bit here just swaps out the  */
  /*       'relativeTo' option, depending on the  */
  /*       current screen size.                   */
  /* -------------------------------------------- */

  private myCommands: any[] = [];

  @Input()
  set libMasterRouterLink(myCommands: any[]|string) {
    if (myCommands != null) {
      this.myCommands = Array.isArray(myCommands) ? myCommands : [myCommands];
    } else {
      this.myCommands = [];
    }
  }

  constructor(
      private breakpointService: BreakpointService,
      private myRouter: Router,
      private myRoute: ActivatedRoute) { }

  @HostListener('click')
  onClick(): boolean {

    // NOTE: Change 'relativeTo' depending on the current screen size...
    const myRoute = this.breakpointService.isDesktop ? this.myRoute : this.myRoute.parent;
    this.myRouter.navigate(this.myCommands, { relativeTo: myRoute });
    return true;

  }

}
