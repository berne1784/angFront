import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaAprRecReqComponent } from './dia-apr-rec-req.component';

describe('DiaAprRecReqComponent', () => {
  let component: DiaAprRecReqComponent;
  let fixture: ComponentFixture<DiaAprRecReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaAprRecReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaAprRecReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
