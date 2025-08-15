import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAprCyaReqComponent } from './list-apr-cya-req.component';

describe('ListAprCyaReqComponent', () => {
  let component: ListAprCyaReqComponent;
  let fixture: ComponentFixture<ListAprCyaReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListAprCyaReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListAprCyaReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
