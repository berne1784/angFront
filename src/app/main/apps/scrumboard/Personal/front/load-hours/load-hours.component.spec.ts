import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadHoursComponent } from './load-hours.component';

describe('LoadHoursComponent', () => {
  let component: LoadHoursComponent;
  let fixture: ComponentFixture<LoadHoursComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LoadHoursComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoadHoursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
