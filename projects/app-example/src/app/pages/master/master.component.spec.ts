import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule, ActivatedRoute, ParamMap, convertToParamMap } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { StoreModule } from '@ngrx/store';
import { Subject, Subscription } from 'rxjs';
import { HeaderComponent, ListItemComponent } from '../../components';
import { DetailComponent } from '../detail/detail.component';
import { MasterComponent } from './master.component';
import { BreakpointService, LibMasterDetailModule } from '@lib/master-detail';
import { charactersReducer } from '../../state';

describe('<app-master /> Page', () => {
  let component: MasterComponent;
  let fixture: ComponentFixture<MasterComponent>;
  let routeSubject$: Subject<ParamMap>;
  let routeChangeSub$: Subscription;

  beforeEach(waitForAsync(() => {
    routeSubject$ = new Subject<ParamMap>();
    TestBed.configureTestingModule({
      declarations: [
        HeaderComponent,
        MasterComponent
      ],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            firstChild: {
              paramMap: routeSubject$.asObservable()
            }
          }
        }
      ],
      imports: [
        LibMasterDetailModule,
        RouterModule.forRoot([]),
        StoreModule.forRoot({ characters: charactersReducer })
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    routeChangeSub$ = new Subscription();
    fixture = TestBed.createComponent(MasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Smoke Test', () => {

    it('Component should be created', () => {
      expect(component).toBeTruthy();
    });

  });

  describe('When Initialising', () => {

    it('should subscribe to all child route changes', () => {
      const params1 = convertToParamMap({ id: 1 });
      const params2 = convertToParamMap({ id: 2 });
      component.getRouteParams = jasmine.createSpy('getRouteParams');
      component.ngOnInit();
      routeSubject$.next(params1);
      expect(component.getRouteParams).toHaveBeenCalledWith(params1);
      routeSubject$.next(params2);
      expect(component.getRouteParams).toHaveBeenCalledWith(params2);
    });

  });

  describe('When destroying the component', () => {

    it('should unsubscribe from any subscriptions', () => {
      component.ngOnInit();
      spyOn(routeChangeSub$, 'unsubscribe').and.callThrough();
      component.routeChangeSub$ = routeChangeSub$;
      component.ngOnDestroy();
      expect(routeChangeSub$.unsubscribe).toHaveBeenCalled();
    });

  });

  describe('When inspecting the route params', () => {

    it('does not update the store if an id param is not present', () => {
      const args = {};
      component.getRouteParams(convertToParamMap(args));
      spyOn(component.store, 'pipe').and.callThrough();
      expect(component.store.pipe).not.toHaveBeenCalled();
    });

    it('returns nothing if no id params is present', () => {
      expect(component.getRouteParams(convertToParamMap({})))
        .toBeNull();
    });

    it('updates the store if the id param is present', () => {
      const args = { id: 5 };
      component.getRouteParams(convertToParamMap(args));
      spyOn(component.store, 'pipe').and.callThrough();
      expect(component.store.pipe as jasmine.Spy).not
        .toHaveBeenCalledWith(jasmine.any(Object), args);
    });

    it('returns the correct id is an id param is present', () => {
      expect(component.getRouteParams(convertToParamMap({ id: 2 })))
        .toEqual(2);
    });

  });

});

describe('<app-master /> Page selection', () => {
  let harness: RouterTestingHarness;

  const getSelected = () => Array.from(
    harness.routeNativeElement.querySelectorAll('.--is-selected h1'),
    element => element.textContent.trim());

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [
        HeaderComponent,
        ListItemComponent,
        MasterComponent,
        DetailComponent
      ],
      imports: [
        LibMasterDetailModule,
        RouterModule.forRoot([
          {
            path: 'master',
            component: MasterComponent,
            children: [
              { path: 'detail', component: DetailComponent },
              { path: 'detail/:id', component: DetailComponent }
            ]
          }
        ]),
        StoreModule.forRoot({ characters: charactersReducer })
      ],
      providers: [
        { provide: BreakpointService, useValue: { isDesktop: true } }
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    });
    harness = await RouterTestingHarness.create();
  });

  it('highlights the item opened from the page without a selection', async () => {
    await harness.navigateByUrl('/master/detail');
    expect(getSelected()).toEqual([]);
    await harness.navigateByUrl('/master/detail/3');
    expect(getSelected()).toEqual(['Jack Ross']);
  });

  it('moves the highlight when another item is opened', async () => {
    await harness.navigateByUrl('/master/detail/3');
    expect(getSelected()).toEqual(['Jack Ross']);
    await harness.navigateByUrl('/master/detail/5');
    expect(getSelected()).toEqual(['Sam Weinberg']);
  });

  it('clears the highlight when the detail page has no item', async () => {
    await harness.navigateByUrl('/master/detail/3');
    await harness.navigateByUrl('/master/detail');
    expect(getSelected()).toEqual([]);
  });

});
