import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListRepCluReqComponent } from './list-rep-clu-req.component';

describe('ListRepCluReqComponent', () => {
  let component: ListRepCluReqComponent;
  let fixture: ComponentFixture<ListRepCluReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListRepCluReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListRepCluReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
