import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TraRiskSegComponent } from './tra-risk-seg.component';

describe('TraRiskSegComponent', () => {
  let component: TraRiskSegComponent;
  let fixture: ComponentFixture<TraRiskSegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TraRiskSegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TraRiskSegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
