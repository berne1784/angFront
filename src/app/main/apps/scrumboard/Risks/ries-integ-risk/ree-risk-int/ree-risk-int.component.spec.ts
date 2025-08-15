import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReeRiskIntComponent } from './ree-risk-int.component';

describe('ReeRiskIntComponent', () => {
  let component: ReeRiskIntComponent;
  let fixture: ComponentFixture<ReeRiskIntComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReeRiskIntComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReeRiskIntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
