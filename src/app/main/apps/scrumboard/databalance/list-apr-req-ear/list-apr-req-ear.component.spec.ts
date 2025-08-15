import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAprReqEarComponent } from './list-apr-req-ear.component';

describe('ListAprReqEarComponent', () => {
  let component: ListAprReqEarComponent;
  let fixture: ComponentFixture<ListAprReqEarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListAprReqEarComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListAprReqEarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
