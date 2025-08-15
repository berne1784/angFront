import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ValRiskIntComponent } from './val-risk-int.component';

describe('ValRiskIntComponent', () => {
  let component: ValRiskIntComponent;
  let fixture: ComponentFixture<ValRiskIntComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ValRiskIntComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ValRiskIntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
