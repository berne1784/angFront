import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaAprCausasComponent } from './dia-apr-causas.component';

describe('DiaAnaComponent', () => {
  let component: DiaAprCausasComponent;
  let fixture: ComponentFixture<DiaAprCausasComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaAprCausasComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaAprCausasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
