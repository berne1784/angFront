import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RptCumProComponent } from './rpt-cum-pro.component';

describe('RptCumProComponent', () => {
  let component: RptCumProComponent;
  let fixture: ComponentFixture<RptCumProComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RptCumProComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RptCumProComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
