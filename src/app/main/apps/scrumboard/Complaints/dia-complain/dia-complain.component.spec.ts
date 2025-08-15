import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaComplainComponent } from './dia-complain.component';

describe('AnaRisksComponent', () => {
  let component: DiaComplainComponent;
  let fixture: ComponentFixture<DiaComplainComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaComplainComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaComplainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
