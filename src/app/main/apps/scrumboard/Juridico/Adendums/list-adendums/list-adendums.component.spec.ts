import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAdendumsComponent } from './list-adendums.component';

describe('ListAdendumsComponent', () => {
  let component: ListAdendumsComponent;
  let fixture: ComponentFixture<ListAdendumsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListAdendumsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListAdendumsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
