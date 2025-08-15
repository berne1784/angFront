import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAprCluReqComponent } from './list-apr-clu-req.component';

describe('ListAprCluReqComponent', () => {
  let component: ListAprCluReqComponent;
  let fixture: ComponentFixture<ListAprCluReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListAprCluReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListAprCluReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
