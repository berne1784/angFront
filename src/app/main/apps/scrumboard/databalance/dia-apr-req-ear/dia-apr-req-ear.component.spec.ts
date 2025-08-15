import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaAprReqEarComponent } from './dia-apr-req-ear.component';

describe('DiaAprReqEarComponent', () => {
  let component: DiaAprReqEarComponent;
  let fixture: ComponentFixture<DiaAprReqEarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaAprReqEarComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaAprReqEarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
