import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaAprReqComponent } from './dia-apr-req.component';

describe('DiaAprReqComponent', () => {
  let component: DiaAprReqComponent;
  let fixture: ComponentFixture<DiaAprReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaAprReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaAprReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
