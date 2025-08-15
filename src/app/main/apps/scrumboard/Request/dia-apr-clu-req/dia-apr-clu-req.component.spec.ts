import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaAprCluReqComponent } from './dia-apr-clu-req.component';

describe('DiaAprCluReqComponent', () => {
  let component: DiaAprCluReqComponent;
  let fixture: ComponentFixture<DiaAprCluReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaAprCluReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaAprCluReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
