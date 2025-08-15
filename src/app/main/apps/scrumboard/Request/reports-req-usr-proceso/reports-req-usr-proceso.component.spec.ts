import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportsReqUsrProcesoComponent } from './reports-req-usr-proceso.component';

describe('ReportsReqUsrProcesoComponent', () => {
  let component: ReportsReqUsrProcesoComponent;
  let fixture: ComponentFixture<ReportsReqUsrProcesoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportsReqUsrProcesoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportsReqUsrProcesoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
