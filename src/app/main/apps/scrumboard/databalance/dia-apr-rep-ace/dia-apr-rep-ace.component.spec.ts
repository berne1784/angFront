import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaAprRepAceComponent } from './dia-apr-rep-ace.component';

describe('DiaAprRepAceComponent', () => {
  let component: DiaAprRepAceComponent;
  let fixture: ComponentFixture<DiaAprRepAceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaAprRepAceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaAprRepAceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
