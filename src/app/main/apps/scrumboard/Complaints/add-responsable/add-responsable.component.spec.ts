import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddresponsableComponent } from './add-responsable.component';

describe('AddComplaintComponent', () => {
  let component: AddresponsableComponent;
  let fixture: ComponentFixture<AddresponsableComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddresponsableComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddresponsableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
