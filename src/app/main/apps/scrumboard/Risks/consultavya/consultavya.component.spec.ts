import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultavyaComponent } from './consultavya.component';

describe('ConsultavyaComponent', () => {
  let component: ConsultavyaComponent;
  let fixture: ComponentFixture<ConsultavyaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsultavyaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsultavyaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
