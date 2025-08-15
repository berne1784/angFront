import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ValRiskSegComponent } from './val-risk-seg.component';

describe('ValRiskSegComponent', () => {
  let component: ValRiskSegComponent;
  let fixture: ComponentFixture<ValRiskSegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ValRiskSegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ValRiskSegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
