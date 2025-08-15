import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IdentRiskIntComponent } from './ident-risk-int.component';

describe('IdentRiskIntComponent', () => {
  let component: IdentRiskIntComponent;
  let fixture: ComponentFixture<IdentRiskIntComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IdentRiskIntComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IdentRiskIntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
