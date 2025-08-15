import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReeRiskSegComponent } from './ree-risk-seg.component';

describe('ReeRiskSegComponent', () => {
  let component: ReeRiskSegComponent;
  let fixture: ComponentFixture<ReeRiskSegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReeRiskSegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReeRiskSegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
