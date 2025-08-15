import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RptCauAccComponent } from './rpt-cau-acc.component';

describe('RptCauAccComponent', () => {
  let component: RptCauAccComponent;
  let fixture: ComponentFixture<RptCauAccComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RptCauAccComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RptCauAccComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
