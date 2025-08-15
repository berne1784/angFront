import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAccReqComponent } from './add-acc-req.component';

describe('AddAccReqComponent', () => {
  let component: AddAccReqComponent;
  let fixture: ComponentFixture<AddAccReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddAccReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddAccReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
