import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCauAccAudComponent } from './add-cau-acc-aud.component';

describe('AddCauAccAudComponent', () => {
  let component: AddCauAccAudComponent;
  let fixture: ComponentFixture<AddCauAccAudComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddCauAccAudComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddCauAccAudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
