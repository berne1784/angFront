import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAprCausasComponent } from './list-apr-causas.component';

describe('ListDeterminaCausasComponent', () => {
  let component: ListAprCausasComponent;
  let fixture: ComponentFixture<ListAprCausasComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListAprCausasComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListAprCausasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
