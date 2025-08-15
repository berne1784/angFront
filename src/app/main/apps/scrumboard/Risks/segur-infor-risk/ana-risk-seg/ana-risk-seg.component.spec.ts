import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AnaRiskSegComponent } from './ana-risk-seg.component';

describe('AnaRiskSegComponent', () => {
  let component: AnaRiskSegComponent;
  let fixture: ComponentFixture<AnaRiskSegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AnaRiskSegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AnaRiskSegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
