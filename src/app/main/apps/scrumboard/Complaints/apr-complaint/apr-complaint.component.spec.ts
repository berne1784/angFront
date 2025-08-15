import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AprComplaintComponent } from './apr-complaint.component';

describe('AddComplaintComponent', () => {
  let component: AprComplaintComponent;
  let fixture: ComponentFixture<AprComplaintComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AprComplaintComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AprComplaintComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
