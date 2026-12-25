import { EMPTY, Observable, Subscription } from 'rxjs';
import { filter, map, startWith, switchMap } from 'rxjs/operators';
import { Store, select } from '@ngrx/store';
import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, NavigationEnd, ParamMap, Router } from '@angular/router';
import { Character, selectAllCharacters, selectCharacterById } from '../../state';

@Component({
  standalone: false,
  selector: 'app-master',
  templateUrl: './master.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./master.component.scss']
})
export class MasterComponent implements OnInit, OnDestroy {

  public routeChangeSub$: Subscription;
  public character$: Observable<Character>;
  public characters$: Observable<Character[]>;

  constructor(
    public router: Router,
    public route: ActivatedRoute,
    public store: Store<any>) {
      this.characters$ = this.store.select(selectAllCharacters);
  }

  ngOnInit() {
    /* ------------------------------------------------- */
    /* Listen for changes in the route, then highlight   */
    /* the selected item in the list. The child route is */
    /* replaced when moving between 'detail' and         */
    /* 'detail/:id', so look it up on every navigation   */
    /* ------------------------------------------------- */
    this.routeChangeSub$ = this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        startWith(null),
        map(() => this.route.firstChild),
        switchMap(child => child ? child.paramMap : EMPTY)
      )
      .subscribe(params => this.getRouteParams(params));
  }

  ngOnDestroy() {
    this.routeChangeSub$.unsubscribe();
  }

  getRouteParams(params: ParamMap): number {
    const characterId = params.get('id');
    let id: number = null;
    if (characterId) {
      this.character$ = this.store.pipe(
        select(selectCharacterById, { id: characterId })
      );
      id = parseInt(characterId, 10);
    } else {
      this.character$ = null;
    }
    return id;
  }

}
