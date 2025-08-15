import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddRiskSegComponent } from './add-risk-seg.component';

describe('AddRiskSegComponent', () => {
  let component: AddRiskSegComponent;
  let fixture: ComponentFixture<AddRiskSegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddRiskSegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddRiskSegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
