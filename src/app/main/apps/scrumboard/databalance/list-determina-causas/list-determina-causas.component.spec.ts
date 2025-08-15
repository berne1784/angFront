import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDeterminaCausasComponent } from './list-determina-causas.component';

describe('ListDeterminaCausasComponent', () => {
  let component: ListDeterminaCausasComponent;
  let fixture: ComponentFixture<ListDeterminaCausasComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListDeterminaCausasComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListDeterminaCausasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
