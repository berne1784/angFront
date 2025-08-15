import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RptConMenComponent } from './rpt-con-men.component';

describe('RptConMenComponent', () => {
  let component: RptConMenComponent;
  let fixture: ComponentFixture<RptConMenComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RptConMenComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RptConMenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
