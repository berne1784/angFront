import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddRiskIntComponent } from './add-risk-int.component';

describe('AddRiskIntComponent', () => {
  let component: AddRiskIntComponent;
  let fixture: ComponentFixture<AddRiskIntComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddRiskIntComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddRiskIntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
