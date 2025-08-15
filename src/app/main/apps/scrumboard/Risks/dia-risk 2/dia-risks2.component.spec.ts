import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaRisks2Component } from './dia-risks2.component';

describe('AnaRisksComponent', () => {
  let component: DiaRisks2Component;
  let fixture: ComponentFixture<DiaRisks2Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaRisks2Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaRisks2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
