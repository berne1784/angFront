import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaAgrEntComponent } from './dia-agr-ent.component';

describe('DiaAgrEntComponent', () => {
  let component: DiaAgrEntComponent;
  let fixture: ComponentFixture<DiaAgrEntComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaAgrEntComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaAgrEntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
