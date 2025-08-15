import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RiesIntegRiskComponent } from './ries-integ-risk.component';

describe('RiesIntegRiskComponent', () => {
  let component: RiesIntegRiskComponent;
  let fixture: ComponentFixture<RiesIntegRiskComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RiesIntegRiskComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RiesIntegRiskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
