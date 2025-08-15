import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaAprCyaReqComponent } from './dia-apr-cya-req.component';

describe('DiaAprCyaReqComponent', () => {
  let component: DiaAprCyaReqComponent;
  let fixture: ComponentFixture<DiaAprCyaReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaAprCyaReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaAprCyaReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
