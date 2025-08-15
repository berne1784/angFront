import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCausasComponent } from './add-causas.component';

describe('AddRisksComponent', () => {
  let component: AddCausasComponent;
  let fixture: ComponentFixture<AddCausasComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddCausasComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddCausasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
