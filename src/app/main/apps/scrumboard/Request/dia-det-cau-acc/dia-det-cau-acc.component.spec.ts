import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaDetCauAccComponent } from './dia-det-cau-acc.component';

describe('DiaDetCauAccComponent', () => {
  let component: DiaDetCauAccComponent;
  let fixture: ComponentFixture<DiaDetCauAccComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaDetCauAccComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaDetCauAccComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
