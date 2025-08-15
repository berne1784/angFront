import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AnaValRiskIntComponent } from './ana-val-risk-int.component';

describe('AnaValRiskIntComponent', () => {
  let component: AnaValRiskIntComponent;
  let fixture: ComponentFixture<AnaValRiskIntComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AnaValRiskIntComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AnaValRiskIntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
