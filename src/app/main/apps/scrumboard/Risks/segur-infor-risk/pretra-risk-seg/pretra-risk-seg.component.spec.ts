import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PretraRiskSegComponent } from './pretra-risk-seg.component';

describe('PretraRiskSegComponent', () => {
  let component: PretraRiskSegComponent;
  let fixture: ComponentFixture<PretraRiskSegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PretraRiskSegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PretraRiskSegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
