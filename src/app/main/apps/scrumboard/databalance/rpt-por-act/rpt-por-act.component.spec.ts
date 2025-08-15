import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RptPorActComponent } from './rpt-por-act.component';

describe('RptPorActComponent', () => {
  let component: RptPorActComponent;
  let fixture: ComponentFixture<RptPorActComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RptPorActComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RptPorActComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
