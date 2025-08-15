import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RptCauAccReqComponent } from './rpt-cau-acc-req.component';

describe('RptCauAccReqComponent', () => {
  let component: RptCauAccReqComponent;
  let fixture: ComponentFixture<RptCauAccReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RptCauAccReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RptCauAccReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
