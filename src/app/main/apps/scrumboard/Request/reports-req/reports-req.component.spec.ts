import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportsReqComponent } from './reports-req.component';

describe('ReportsReqComponent', () => {
  let component: ReportsReqComponent;
  let fixture: ComponentFixture<ReportsReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportsReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportsReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
