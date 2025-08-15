import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportBuzonComponent } from './report-buzon.component';

describe('ReportBuzonComponent', () => {
  let component: ReportBuzonComponent;
  let fixture: ComponentFixture<ReportBuzonComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportBuzonComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportBuzonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
