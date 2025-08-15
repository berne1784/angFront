import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CargatcComponent } from './cargatc.component';

describe('CargatcComponent', () => {
  let component: CargatcComponent;
  let fixture: ComponentFixture<CargatcComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CargatcComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CargatcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
