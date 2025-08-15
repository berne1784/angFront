import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SegurInforRiskComponent } from './segur-infor-risk.component';

describe('SegurInforRiskComponent', () => {
  let component: SegurInforRiskComponent;
  let fixture: ComponentFixture<SegurInforRiskComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SegurInforRiskComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SegurInforRiskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
