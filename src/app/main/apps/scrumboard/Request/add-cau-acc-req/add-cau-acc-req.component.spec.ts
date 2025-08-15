import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCauAccReqComponent } from './add-cau-acc-req.component';

describe('AddCauAccReqComponent', () => {
  let component: AddCauAccReqComponent;
  let fixture: ComponentFixture<AddCauAccReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddCauAccReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddCauAccReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
